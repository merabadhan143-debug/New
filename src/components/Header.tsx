import {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, MessageCircle, Phone, X} from 'lucide-react';
import {Link, useRouter} from '../context/RouterContext';
import {NCR_NAV_ITEMS, ROUTES, SERVICE_NAV_ITEMS} from '../data/routes';
import {getWhatsAppHref, SITE_CONFIG} from '../config/siteConfig';
import {BrandLogo} from './BrandLogo';

export function Header() {
  const {pathname} = useRouter();
  const whatsappUrl = getWhatsAppHref('Court Marriage & Legal Guidance') || '#';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-[13px] font-medium transition-colors py-1 border-b ${
      active
        ? 'text-[#681C32] border-[#C6A15B]'
        : 'text-[#292929] border-transparent hover:text-[#681C32] hover:border-[#C6A15B]/60'
    }`;

  const isServiceActive =
    SERVICE_NAV_ITEMS.some((i) => i.path === pathname) ||
    NCR_NAV_ITEMS.some((i) => i.path === pathname);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFF9F0]/95 backdrop-blur-md border-b border-[#681C32]/12 no-print">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[80px] flex items-center justify-between gap-4 xl:gap-6">
        {/* Zone 1: Brand Logo & Prominent Wordmark */}
        <Link
          to={ROUTES.home}
          aria-label={SITE_CONFIG.brandName}
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 leading-none group"
        >
          <BrandLogo size={42} className="w-[36px] h-[36px] sm:w-[42px] sm:h-[42px] lg:w-[46px] lg:h-[46px] transition-transform duration-150 group-hover:scale-[1.03]" />
          <span className="font-editorial text-[26px] sm:text-[31px] lg:text-[34px] xl:text-[38px] font-bold tracking-tight text-[#681C32] leading-none">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-5">
          <Link to={ROUTES.home} className={navLinkClass(pathname === ROUTES.home)}>
            Home
          </Link>
          <Link to={ROUTES.about} className={navLinkClass(pathname === ROUTES.about)}>
            About Us
          </Link>
          <Link to={ROUTES.courtMarriage} className={navLinkClass(pathname === ROUTES.courtMarriage)}>
            Court Marriage
          </Link>
          <Link to={ROUTES.aryaSamaj} className={navLinkClass(pathname === ROUTES.aryaSamaj)}>
            Arya Samaj
          </Link>
          <Link to={ROUTES.registration} className={navLinkClass(pathname === ROUTES.registration)}>
            Registration
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(isServiceActive)}`}
            >
              Our Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute right-0 top-[calc(100%+12px)] w-[540px] rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 shadow-xl p-6 grid grid-cols-12 gap-6 z-50">
                <div className="col-span-7 space-y-1">
                  <p className="text-xs font-medium text-[#8C6A27] pb-2 border-b border-[#681C32]/10">
                    Marriage Services & Guides
                  </p>
                  {SERVICE_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block rounded-lg px-2.5 py-2 hover:bg-[#FFF9F0] transition-colors"
                    >
                      <span className="block text-[13px] font-medium text-[#292929]">{item.label}</span>
                      <span className="block text-[12px] text-[#5C534E]">{item.desc}</span>
                    </Link>
                  ))}
                </div>
                <div className="col-span-5 space-y-1 pl-5 border-l border-[#681C32]/10">
                  <p className="text-xs font-medium text-[#8C6A27] pb-2 border-b border-[#681C32]/10">
                    Delhi NCR Coverage
                  </p>
                  {NCR_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block rounded-lg px-2.5 py-2 hover:bg-[#FFF9F0] transition-colors"
                    >
                      <span className="block text-[13px] font-medium text-[#292929]">{item.label}</span>
                      <span className="block text-[12px] text-[#5C534E]">{item.desc}</span>
                    </Link>
                  ))}
                  <div className="pt-3 mt-3 border-t border-[#681C32]/10">
                    <Link
                      to={ROUTES.faqs}
                      className="block px-2.5 py-1.5 text-[13px] font-medium text-[#681C32] hover:underline underline-offset-2"
                    >
                      Frequently Asked Questions
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to={ROUTES.contact} className={navLinkClass(pathname === ROUTES.contact)}>
            Contact Us
          </Link>
        </nav>

        {/* Zone 3: Direct Call & WhatsApp Actions + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            aria-label={`Call Mera Bandhan at ${SITE_CONFIG.phoneRaw}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#681C32]/25 text-[#681C32] hover:bg-[#F5ECEE] px-3 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{SITE_CONFIG.phoneRaw}</span>
            <span className="xl:hidden">Call</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#681C32] text-[#FFF9F0] hover:bg-[#4E1324] px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#E8D7B2]" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-[#681C32]/20 text-[#681C32] hover:bg-[#F5ECEE] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#681C32]/12 max-h-[calc(100vh-60px)] overflow-y-auto px-5 py-6 space-y-6">
          <div className="flex flex-col space-y-1">
            {[
              {label: 'Home', path: ROUTES.home},
              {label: 'About Us', path: ROUTES.about},
              {label: 'Contact Us', path: ROUTES.contact},
              {label: 'FAQs', path: ROUTES.faqs},
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`py-2.5 text-[15px] font-medium border-b border-[#681C32]/8 ${
                  pathname === item.path ? 'text-[#681C32]' : 'text-[#292929]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#8C6A27]">Services & Guides</p>
            <div className="grid grid-cols-1 gap-1.5">
              {SERVICE_NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="py-2 text-sm text-[#292929] hover:text-[#681C32]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#8C6A27]">Delhi NCR Locations</p>
            <div className="grid grid-cols-2 gap-2">
              {NCR_NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="py-2 text-sm text-[#292929] hover:text-[#681C32]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#681C32]/25 text-[#681C32] px-5 py-3 text-sm font-medium"
            >
              <Phone className="h-4 w-4" />
              Call {SITE_CONFIG.phoneRaw}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#681C32] text-[#FFF9F0] px-5 py-3 text-sm font-medium"
            >
              <MessageCircle className="h-4 w-4 text-[#E8D7B2]" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
