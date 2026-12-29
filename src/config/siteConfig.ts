const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const assetUrl = (relativePath: string) => `${BASE_URL}/${relativePath.replace(/^\/+/, '')}`;

export const IMAGES = {
  heroCouple: assetUrl('src/assets/images/hero_indian_couple_1798010471089.jpg'),
  courtMarriage: assetUrl('src/assets/images/service_court_marriage_1798010472220.jpg'),
  aryaSamaj: assetUrl('src/assets/images/service_arya_samaj_1798010472546.jpg'),
  registration: assetUrl('src/assets/images/service_marriage_registration_1798010468163.jpg'),
  interfaith: assetUrl('src/assets/images/service_interfaith_couple_1798010469775.jpg'),
  office: assetUrl('src/assets/images/about_consultancy_office_1798010473522.jpg'),
} as const;

export const ENQUIRY_SERVICES = [
  'Court Marriage',
  'Arya Samaj Marriage',
  'Marriage Registration',
  'Inter-Caste Marriage',
  'Inter-Religion Marriage',
  'Other Legal Marriage Assistance',
] as const;

export type EnquiryServiceType = (typeof ENQUIRY_SERVICES)[number];

const DEFAULT_PHONE = '+919643986012';
const rawWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || DEFAULT_PHONE;
const rawPhone = (import.meta.env.VITE_PHONE_NUMBER as string | undefined)?.trim() || DEFAULT_PHONE;
const rawEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'merabadhan143@gmail.com';
const rawSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() || '';

const whatsappDigits = (rawWhatsApp.includes('[YOUR') ? DEFAULT_PHONE : rawWhatsApp).replace(/\D/g, '');
const phoneDigits = (rawPhone.includes('[YOUR') ? DEFAULT_PHONE : rawPhone).replace(/\D/g, '');

function formatIndianPhone(digits: string): string {
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export const SITE_CONFIG = {
  brandName: 'Mera Bandhan',
  tagline: 'Your Love. Your Marriage. Our Guidance.',
  region: 'Delhi and Delhi NCR, India',
  whatsappPlaceholder: '+91 96439 86012',
  whatsappRaw: formatIndianPhone(whatsappDigits),
  whatsappDigits,
  isWhatsAppConfigured: whatsappDigits.length >= 10,
  phoneRaw: formatIndianPhone(phoneDigits),
  phoneHref: `tel:+${phoneDigits}`,
  isPhoneConfigured: phoneDigits.length >= 10,
  email: rawEmail,
  siteUrl: rawSiteUrl,
  gaMeasurementId: (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '',
  gscVerification: (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim() || '',
  legalDisclaimer:
    'Mera Bandhan provides marriage consultancy, documentation assistance and guidance regarding applicable marriage procedures. Marriage solemnization, registration and issuance of marriage certificates are subject to applicable Indian laws, eligibility conditions and the decisions of the competent authorities. Mera Bandhan does not claim to be a government department or government-authorized marriage registration authority.',
  privacyStatement:
    'We respect the sensitive personal nature of marriage consultations and identification documents. Details submitted to Mera Bandhan are kept strictly confidential, never published or sold, and used solely to respond to your enquiry and provide requested guidance.',
} as const;

export function buildWhatsAppMessage(service?: string, area?: string): string {
  const parts = ['Hello Mera Bandhan, I would like confidential guidance regarding'];
  if (service) {
    parts.push(`${service}`);
  } else {
    parts.push('legal marriage services');
  }
  if (area) {
    parts.push(`in ${area}`);
  } else {
    parts.push('in Delhi NCR');
  }
  return `${parts.join(' ')}. Please share how we can schedule a free consultation.`;
}

export function getWhatsAppHref(service?: string, area?: string): string | null {
  if (!SITE_CONFIG.isWhatsAppConfigured) return null;
  const text = encodeURIComponent(buildWhatsAppMessage(service, area));
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${text}`;
}
