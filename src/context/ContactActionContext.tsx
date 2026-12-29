import React, {createContext, useCallback, useContext, useState} from 'react';
import {Check, Copy, MessageCircle, Phone, X} from 'lucide-react';
import {buildWhatsAppMessage, getWhatsAppHref, SITE_CONFIG} from '../config/siteConfig';
import {useRouter} from './RouterContext';
import {ROUTES} from '../data/routes';

interface ContactModalState {
  open: boolean;
  mode: 'whatsapp' | 'phone';
  service?: string;
  area?: string;
}

interface ContactActionContextValue {
  openWhatsApp: (service?: string, area?: string) => void;
  openPhone: () => void;
}

const ContactActionContext = createContext<ContactActionContextValue>({
  openWhatsApp: () => {},
  openPhone: () => {},
});

export function ContactActionProvider({children}: {children: React.ReactNode}) {
  const {navigate} = useRouter();
  const [modal, setModal] = useState<ContactModalState>({open: false, mode: 'whatsapp'});
  const [copied, setCopied] = useState(false);

  const openWhatsApp = useCallback((service?: string, area?: string) => {
    const href = getWhatsAppHref(service, area);
    if (href) {
      const a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }
    setCopied(false);
    setModal({open: true, mode: 'whatsapp', service, area});
  }, []);

  const openPhone = useCallback(() => {
    if (SITE_CONFIG.isPhoneConfigured && SITE_CONFIG.phoneHref) {
      const a = document.createElement('a');
      a.href = SITE_CONFIG.phoneHref;
      a.click();
      return;
    }
    setCopied(false);
    setModal({open: true, mode: 'phone'});
  }, []);

  const prefilledMessage = buildWhatsAppMessage(modal.service, modal.area);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <ContactActionContext.Provider value={{openWhatsApp, openPhone}}>
      {children}
      {modal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292929]/55 backdrop-blur-xs p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-action-title"
          onClick={() => setModal((prev) => ({...prev, open: false}))}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-6 sm:p-7 shadow-xl text-[#292929]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#681C32]/10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#F5ECEE] text-[#681C32] flex items-center justify-center shrink-0">
                  {modal.mode === 'whatsapp' ? (
                    <MessageCircle className="h-5 w-5" />
                  ) : (
                    <Phone className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h3 id="contact-action-title" className="text-2xl font-semibold text-[#681C32] leading-tight">
                    {modal.mode === 'whatsapp' ? 'WhatsApp Enquiry Ready' : 'Direct Call Contact'}
                  </h3>
                  <p className="text-xs text-[#5C534E] mt-0.5">
                    {modal.mode === 'whatsapp'
                      ? `WhatsApp placeholder: ${SITE_CONFIG.whatsappPlaceholder}`
                      : `Phone placeholder: ${SITE_CONFIG.phoneRaw}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModal((prev) => ({...prev, open: false}))}
                className="p-1.5 rounded-md text-[#5C534E] hover:text-[#681C32] hover:bg-[#F5ECEE] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 text-sm leading-relaxed text-[#292929]">
              {modal.mode === 'whatsapp' ? (
                <>
                  <p className="text-[#5C534E]">
                    Before launch, set <code className="px-1.5 py-0.5 rounded bg-[#F5ECEE] text-[#681C32] text-xs">VITE_WHATSAPP_NUMBER</code> in your environment configuration to connect this button directly to WhatsApp. In the meantime, your pre-filled message is ready below:
                  </p>
                  <div className="rounded-lg bg-[#FFF9F0] border border-[#C6A15B]/35 p-4 text-sm text-[#292929]">
                    <p className="text-xs text-[#8C6A27] font-medium mb-1.5">Pre-filled WhatsApp message</p>
                    <p>{prefilledMessage}</p>
                  </div>
                </>
              ) : (
                <p className="text-[#5C534E]">
                  Set <code className="px-1.5 py-0.5 rounded bg-[#F5ECEE] text-[#681C32] text-xs">VITE_PHONE_NUMBER</code> before launch to enable one-tap calling. You can immediately submit a confidential enquiry online and our team will reach back via your preferred number.
                </p>
              )}

              <p className="text-xs text-[#5C534E]">
                Email enquiries can also be directed to{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#681C32] underline underline-offset-2">
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#681C32]/10">
              {modal.mode === 'whatsapp' && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#681C32]/25 text-[#681C32] hover:bg-[#F5ECEE] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Message Copied' : 'Copy Message'}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setModal((prev) => ({...prev, open: false}));
                  navigate(`${ROUTES.contact}#enquiry-form`);
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg bg-[#681C32] text-[#FFF9F0] hover:bg-[#4E1324] transition-colors cursor-pointer"
              >
                Use Enquiry Form
              </button>
            </div>
          </div>
        </div>
      )}
    </ContactActionContext.Provider>
  );
}

export function useContactActions() {
  return useContext(ContactActionContext);
}
