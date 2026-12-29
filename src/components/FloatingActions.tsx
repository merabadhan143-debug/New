import {CalendarCheck, MessageCircle, Phone} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {ROUTES} from '../data/routes';
import {getWhatsAppHref, SITE_CONFIG} from '../config/siteConfig';

export function FloatingActions() {
  const {navigate, pathname} = useRouter();

  if (pathname === ROUTES.admin) {
    return null;
  }

  const whatsappUrl = getWhatsAppHref('Court Marriage & Arya Samaj Guidance') || '#';

  return (
    <>
      {/* Desktop floating Call & WhatsApp buttons */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-2.5 no-print">
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call Mera Bandhan directly at ${SITE_CONFIG.phoneRaw}`}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#681C32] hover:bg-[#4E1324] text-[#FFF9F0] shadow-lg px-4 py-3 text-sm font-medium transition-all"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#E8D7B2]" />
          <span className="whitespace-nowrap tabular-nums">{SITE_CONFIG.phoneRaw}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Mera Bandhan"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#1B6B44] hover:bg-[#155536] text-[#FFFFFF] shadow-lg px-4 py-3 text-sm font-medium transition-all"
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>
      </div>

      {/* Compact mobile sticky bottom contact bar (54px height -> combined with 60px header = 114px < 15% of 844px) */}
      <div
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 h-[54px] bg-[#FFFFFF] border-t border-[#C6A15B]/40 grid grid-cols-3 divide-x divide-[#681C32]/10 shadow-[0_-4px_16px_rgba(41,41,41,0.08)] no-print"
        aria-label="Quick contact actions"
      >
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call ${SITE_CONFIG.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 text-[12px] font-medium text-[#292929] active:bg-[#FFF9F0]"
        >
          <Phone className="h-4 w-4 text-[#681C32]" />
          <span>Call</span>
        </a>
        <button
          type="button"
          onClick={() => navigate(`${ROUTES.contact}#enquiry-form`)}
          className="flex items-center justify-center gap-1.5 text-[12px] font-medium text-[#681C32] active:bg-[#F5ECEE] cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Consult</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center gap-1.5 text-[12px] font-medium bg-[#1B6B44] text-[#FFFFFF] active:bg-[#155536]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
