import {Mail, MessageCircle, Phone} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {NCR_NAV_ITEMS, ROUTES, SERVICE_NAV_ITEMS} from '../data/routes';
import {getWhatsAppHref, SITE_CONFIG} from '../config/siteConfig';

export function Footer() {
  const whatsappUrl = getWhatsAppHref('Marriage Consultancy') || '#';
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#292929] text-[#FFF9F0] border-t border-[#C6A15B]/30 no-print">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF9F0]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to={ROUTES.home} className="font-editorial text-3xl font-semibold text-[#FFF9F0] block leading-none">
              {SITE_CONFIG.brandName}
            </Link>
            <p className="font-editorial italic text-lg text-[#E8D7B2]">
              “{SITE_CONFIG.tagline}”
            </p>
            <p className="text-sm leading-relaxed text-[#FFF9F0]/80 max-w-sm">
              Private marriage consultancy, documentation support, and procedural guidance for Court Marriage, Arya Samaj Marriage, and Marriage Registration across {SITE_CONFIG.region}.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1B6B44] hover:bg-[#155536] text-[#FFFFFF] text-xs font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Enquiry
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#FFF9F0]/25 hover:border-[#C6A15B] text-[#FFF9F0] text-xs font-medium transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#E8D7B2]" />
                Call {SITE_CONFIG.phoneRaw}
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-editorial text-xl font-semibold text-[#E8D7B2]">Services & Guides</h3>
            <ul className="space-y-2 text-sm text-[#FFF9F0]/80">
              {SERVICE_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-[#E8D7B2] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-editorial text-xl font-semibold text-[#E8D7B2]">Delhi NCR</h3>
            <ul className="space-y-2 text-sm text-[#FFF9F0]/80">
              <li>
                <Link to="/locations/south-delhi" className="hover:text-[#E8D7B2] transition-colors">
                  South Delhi
                </Link>
              </li>
              <li>
                <Link to="/locations/rohini" className="hover:text-[#E8D7B2] transition-colors">
                  Rohini
                </Link>
              </li>
              <li>
                <Link to="/locations/dwarka" className="hover:text-[#E8D7B2] transition-colors">
                  Dwarka
                </Link>
              </li>
              {NCR_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-[#E8D7B2] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-editorial text-xl font-semibold text-[#E8D7B2]">Company & Legal</h3>
            <ul className="space-y-2 text-sm text-[#FFF9F0]/80">
              <li>
                <Link to={ROUTES.about} className="hover:text-[#E8D7B2] transition-colors">
                  About Mera Bandhan
                </Link>
              </li>
              <li>
                <Link to={ROUTES.faqs} className="hover:text-[#E8D7B2] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to={ROUTES.contact} className="hover:text-[#E8D7B2] transition-colors">
                  Contact & Free Consultation
                </Link>
              </li>
              <li>
                <Link to={ROUTES.privacy} className="hover:text-[#E8D7B2] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to={ROUTES.terms} className="hover:text-[#E8D7B2] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to={ROUTES.disclaimer} className="hover:text-[#E8D7B2] transition-colors">
                  Legal Disclaimer
                </Link>
              </li>
            </ul>
            <div className="pt-3 text-xs text-[#FFF9F0]/75 flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#C6A15B] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#E8D7B2] break-all">
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>

        {/* Legal Transparency Disclaimer */}
        <div className="py-6 border-b border-[#FFF9F0]/12 space-y-2 text-xs leading-relaxed text-[#FFF9F0]/72">
          <p>{SITE_CONFIG.legalDisclaimer}</p>
          <p>{SITE_CONFIG.privacyStatement}</p>
        </div>

        <div className="pt-6 pb-16 sm:pb-0 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF9F0]/65">
          <p>© {year} {SITE_CONFIG.brandName}. All rights reserved. Serving Delhi NCR.</p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" className="hover:text-[#E8D7B2] transition-colors">
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <Link to={ROUTES.admin} className="hover:text-[#E8D7B2] transition-colors">
              Consultant Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
