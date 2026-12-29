import 'dotenv/config';
import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express, {type NextFunction, type Request, type Response} from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

const ALLOWED_SERVICES = [
  'Court Marriage',
  'Arya Samaj Marriage',
  'Marriage Registration',
  'Inter-Caste Marriage',
  'Inter-Religion Marriage',
  'Other Legal Marriage Assistance',
] as const;

const ALLOWED_STATUSES = [
  'New',
  'Contacted',
  'Consultation Scheduled',
  'Completed',
  'Closed',
] as const;

type EnquiryStatus = (typeof ALLOWED_STATUSES)[number];

interface EnquiryRecord {
  id: string;
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  currentCity: string;
  preferredDate: string;
  message: string;
  sourcePage: string;
  status: EnquiryStatus;
  submittedAt: string;
}

interface AdminAuthFile {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface SessionRecord {
  expiresAt: number;
}

const activeSessions = new Map<string, SessionRecord>();
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

// In-memory rate limiter for public enquiry submissions
const rateLimitMap = new Map<string, {count: number; resetAt: number}>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 12;

const SITEMAP_PATHS: Array<{path: string; priority: string; changefreq: string}> = [
  {path: '/', priority: '1.0', changefreq: 'weekly'},
  {path: '/about-us', priority: '0.8', changefreq: 'monthly'},
  {path: '/court-marriage-in-delhi', priority: '0.95', changefreq: 'weekly'},
  {path: '/arya-samaj-marriage-in-delhi', priority: '0.95', changefreq: 'weekly'},
  {path: '/marriage-registration-in-delhi', priority: '0.9', changefreq: 'weekly'},
  {path: '/inter-caste-marriage', priority: '0.85', changefreq: 'monthly'},
  {path: '/inter-religion-marriage', priority: '0.85', changefreq: 'monthly'},
  {path: '/urgent-marriage-assistance', priority: '0.8', changefreq: 'monthly'},
  {path: '/documents-required-for-court-marriage', priority: '0.9', changefreq: 'monthly'},
  {path: '/court-marriage-procedure', priority: '0.9', changefreq: 'monthly'},
  {path: '/marriage-services-in-gurugram', priority: '0.85', changefreq: 'monthly'},
  {path: '/marriage-services-in-noida', priority: '0.85', changefreq: 'monthly'},
  {path: '/marriage-services-in-ghaziabad', priority: '0.85', changefreq: 'monthly'},
  {path: '/marriage-services-in-faridabad', priority: '0.85', changefreq: 'monthly'},
  {path: '/locations/south-delhi', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/lajpat-nagar', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/rohini', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/dwarka', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/janakpuri', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/karol-bagh', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/saket', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/laxmi-nagar', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/vasant-kunj', priority: '0.75', changefreq: 'monthly'},
  {path: '/locations/connaught-place', priority: '0.75', changefreq: 'monthly'},
  {path: '/faqs', priority: '0.85', changefreq: 'monthly'},
  {path: '/contact-us', priority: '0.9', changefreq: 'monthly'},
  {path: '/privacy-policy', priority: '0.4', changefreq: 'yearly'},
  {path: '/terms-and-conditions', priority: '0.4', changefreq: 'yearly'},
  {path: '/legal-disclaimer', priority: '0.4', changefreq: 'yearly'},
];

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
}

async function readEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeEnquiries(records: EnquiryRecord[]): Promise<void> {
  await ensureDataDir();
  const tempPath = `${ENQUIRIES_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(records, null, 2), {mode: 0o600});
  await fs.rename(tempPath, ENQUIRIES_FILE);
}

async function readAdminAuth(): Promise<AdminAuthFile | null> {
  try {
    const raw = await fs.readFile(ADMIN_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AdminAuthFile>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        claimedAt: typeof parsed.claimedAt === 'string' ? parsed.claimedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasscode(passcode: string, saltHex?: string): {salt: string; hash: string} {
  const salt = saltHex ? Buffer.from(saltHex, 'hex') : crypto.randomBytes(16);
  const derived = crypto.scryptSync(passcode, salt, 64);
  return {salt: salt.toString('hex'), hash: derived.toString('hex')};
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isPrivateIp(address: string): boolean {
  if (net.isIPv4(address)) {
    const parts = address.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) return true;
    return false;
  }
  if (net.isIPv6(address)) {
    const normalized = address.toLowerCase();
    if (normalized === '::1' || normalized === '::') return true;
    if (normalized.startsWith('fc') || normalized.startsWith('fd') || normalized.startsWith('fe80')) {
      return true;
    }
    if (normalized.startsWith('::ffff:')) {
      const mapped = normalized.slice(7);
      if (net.isIPv4(mapped)) return isPrivateIp(mapped);
    }
  }
  return false;
}

async function isSafeWebhookUrl(rawUrl: string): Promise<boolean> {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
      return false;
    }
    if (net.isIP(host)) {
      return !isPrivateIp(host);
    }
    const resolved = await dns.lookup(host, {all: true});
    if (resolved.length === 0) return false;
    return resolved.every((entry) => !isPrivateIp(entry.address));
  } catch {
    return false;
  }
}

async function notifyWebhook(record: EnquiryRecord): Promise<void> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  const safe = await isSafeWebhookUrl(webhookUrl);
  if (!safe) return;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        event: 'mera_bandhan_enquiry',
        referenceId: record.referenceId,
        fullName: record.fullName,
        phone: record.phone,
        email: record.email,
        serviceRequired: record.serviceRequired,
        currentCity: record.currentCity,
        preferredDate: record.preferredDate,
        message: record.message,
        sourcePage: record.sourcePage,
        submittedAt: record.submittedAt,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
  } catch {
    // Do not leak webhook errors or block client enquiry confirmation
  }
}

function getBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}

function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  const session = activeSessions.get(token);
  if (!session) return false;
  if (Date.now() > session.expiresAt) {
    activeSessions.delete(token);
    return false;
  }
  return true;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = getBearerToken(req);
  if (!isTokenValid(token)) {
    res.status(401).json({error: 'Unauthorized. Please sign in to access enquiries.'});
    return;
  }
  next();
}

function getPublicOrigin(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured.startsWith('http') && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const protoHeader = (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim();
  const protocol = protoHeader === 'https' ? 'https' : 'http';
  const host = (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim() || req.get('host') || `localhost:${PORT}`;
  return `${protocol}://${host}`;
}

function xmlEscape(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function checkRateLimit(req: Request): boolean {
  const ip =
    (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
    req.socket.remoteAddress ||
    'unknown';
  const now = Date.now();
  const current = rateLimitMap.get(ip);
  if (!current || now > current.resetAt) {
    rateLimitMap.set(ip, {count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS});
    return true;
  }
  if (current.count >= RATE_LIMIT_MAX) {
    return false;
  }
  current.count += 1;
  return true;
}

async function createApp(): Promise<express.Express> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.use((req: Request, res: Response, next: NextFunction) => {
    const forwardedProto = (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim();
    const host = (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim() || req.get('host') || '';
    const isLocalHost = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host);

    if (isProduction && !isLocalHost && forwardedProto === 'http') {
      res.redirect(301, `https://${host}${req.originalUrl}`);
      return;
    }
    if (isProduction && !isLocalHost && forwardedProto === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Never serve private backend data files statically
  app.use('/data', (_req: Request, res: Response) => {
    res.status(404).end();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  app.get('/api/config/public', (_req: Request, res: Response) => {
    const waRaw = (process.env.VITE_WHATSAPP_NUMBER || '+919643986012').trim();
    const phoneRaw = (process.env.VITE_PHONE_NUMBER || '+919643986012').trim();
    res.json({
      whatsappConfigured: waRaw.replace(/\D/g, '').length >= 10,
      phoneConfigured: phoneRaw.replace(/\D/g, '').length >= 10,
      webhookConfigured: Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim()),
      adminPasscodeEnvConfigured: Boolean(process.env.ADMIN_PASSCODE?.trim()),
    });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    if (!checkRateLimit(req)) {
      res.status(429).json({
        error: 'Too many submissions received recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    // Honeypot anti-spam check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(201).json({
        ok: true,
        referenceId: `MB-${Date.now().toString(36).toUpperCase()}`,
        submittedAt: new Date().toISOString(),
      });
      return;
    }

    const fullName = cleanText(body.fullName, 120);
    const phoneRaw = cleanText(body.phone, 30);
    const phoneDigits = phoneRaw.replace(/\D/g, '');
    const email = cleanText(body.email, 160);
    const serviceRequired = cleanText(body.serviceRequired, 80);
    const currentCity = cleanText(body.currentCity, 120);
    const preferredDate = cleanText(body.preferredDate, 40);
    const message = cleanText(body.message, 2000);
    const sourcePage = cleanText(body.sourcePage, 160) || '/';

    if (fullName.length < 2) {
      res.status(400).json({error: 'Please enter your full name.'});
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      res.status(400).json({error: 'Please enter a valid 10 to 15 digit phone number.'});
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      res.status(400).json({error: 'Please enter a valid email address or leave it blank.'});
      return;
    }
    if (!ALLOWED_SERVICES.includes(serviceRequired as (typeof ALLOWED_SERVICES)[number])) {
      res.status(400).json({error: 'Please select a valid service option.'});
      return;
    }
    if (currentCity.length < 2) {
      res.status(400).json({error: 'Please enter your current city or locality.'});
      return;
    }
    if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      res.status(400).json({error: 'Please provide a valid consultation date.'});
      return;
    }

    const submittedAt = new Date().toISOString();
    const referenceId = `MB-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: EnquiryRecord = {
      id: crypto.randomUUID(),
      referenceId,
      fullName,
      phone: phoneRaw,
      email,
      serviceRequired,
      currentCity,
      preferredDate,
      message,
      sourcePage,
      status: 'New',
      submittedAt,
    };

    try {
      const existing = await readEnquiries();
      existing.unshift(record);
      await writeEnquiries(existing.slice(0, 5000));
      void notifyWebhook(record);
      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
      });
    } catch {
      res.status(500).json({
        error: 'We could not save your enquiry right now. Please try again or reach us on WhatsApp.',
      });
    }
  });

  // Protected admin endpoints (strictly never expose customer enquiries publicly)
  app.get('/api/admin/status', async (req: Request, res: Response) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const authFile = await readAdminAuth();
    const token = getBearerToken(req);
    res.json({
      envConfigured,
      claimed: envConfigured || Boolean(authFile),
      authenticated: isTokenValid(token),
    });
  });

  app.post('/api/admin/setup', async (req: Request, res: Response) => {
    if (process.env.ADMIN_PASSCODE?.trim()) {
      res.status(409).json({
        error: 'Admin passcode is already managed through server environment configuration.',
      });
      return;
    }
    const existingAuth = await readAdminAuth();
    if (existingAuth) {
      res.status(409).json({error: 'Admin password has already been claimed.'});
      return;
    }
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({error: 'Choose a password between 8 and 128 characters.'});
      return;
    }

    const {salt, hash} = hashPasscode(passcode);
    const payload: AdminAuthFile = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    try {
      await ensureDataDir();
      await fs.writeFile(ADMIN_AUTH_FILE, JSON.stringify(payload, null, 2), {flag: 'wx', mode: 0o600});
    } catch {
      res.status(409).json({error: 'Admin password has already been claimed.'});
      return;
    }

    const token = crypto.randomBytes(32).toString('hex');
    activeSessions.set(token, {expiresAt: Date.now() + SESSION_TTL_MS});
    res.status(201).json({ok: true, token});
  });

  app.post('/api/admin/login', async (req: Request, res: Response) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({error: 'Please enter the admin password.'});
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    let valid = false;

    if (envPasscode) {
      valid = safeEqualString(passcode, envPasscode);
    } else {
      const authFile = await readAdminAuth();
      if (!authFile) {
        res.status(409).json({error: 'Admin password has not been set up yet.'});
        return;
      }
      const {hash} = hashPasscode(passcode, authFile.salt);
      valid = safeEqualString(hash, authFile.hash);
    }

    if (!valid) {
      res.status(401).json({error: 'Incorrect password. Please try again.'});
      return;
    }

    const token = crypto.randomBytes(32).toString('hex');
    activeSessions.set(token, {expiresAt: Date.now() + SESSION_TTL_MS});
    res.json({ok: true, token});
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = getBearerToken(req);
    if (token) activeSessions.delete(token);
    res.json({ok: true});
  });

  app.get('/api/admin/enquiries', requireAdmin, async (_req: Request, res: Response) => {
    const records = await readEnquiries();
    res.json({enquiries: records});
  });

  app.patch('/api/admin/enquiries/:id', requireAdmin, async (req: Request, res: Response) => {
    const id = cleanText(req.params.id, 80);
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const status = cleanText(body.status, 40);
    if (!ALLOWED_STATUSES.includes(status as EnquiryStatus)) {
      res.status(400).json({error: 'Invalid status value.'});
      return;
    }
    const records = await readEnquiries();
    const index = records.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({error: 'Enquiry not found.'});
      return;
    }
    records[index] = {...records[index], status: status as EnquiryStatus};
    await writeEnquiries(records);
    res.json({ok: true, enquiry: records[index]});
  });

  app.delete('/api/admin/enquiries/:id', requireAdmin, async (req: Request, res: Response) => {
    const id = cleanText(req.params.id, 80);
    const records = await readEnquiries();
    const next = records.filter((item) => item.id !== id);
    if (next.length === records.length) {
      res.status(404).json({error: 'Enquiry not found.'});
      return;
    }
    await writeEnquiries(next);
    res.json({ok: true});
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = getPublicOrigin(req);
    const lastmod = new Date().toISOString().split('T')[0];
    const urlEntries = SITEMAP_PATHS.map(
      (entry) =>
        `  <url>\n    <loc>${xmlEscape(origin + entry.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    ).join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // Dynamic Robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = getPublicOrigin(req);
    const txt = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin-enquiries\n\nSitemap: ${origin}/sitemap.xml\n`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(txt);
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = await fs.readFile(templatePath, 'utf8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').end(template);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {dotfiles: 'ignore'}));
    app.use('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return app;
}

createApp().then((app) => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mera Bandhan server listening on port ${PORT}`);
  });
});
