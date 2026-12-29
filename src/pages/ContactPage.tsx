import {Lock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {getWhatsAppHref, SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

export function ContactPage() {
  const whatsappUrl = getWhatsAppHref('Marriage Consultation') || '#';

  return (
    <>
      <SeoHead
        title="Contact Mera Bandhan – Book Free Marriage Consultation | Delhi NCR"
        description="Reach Mera Bandhan confidentially via consultation enquiry form, WhatsApp, or phone call for Court Marriage, Arya Samaj Marriage, and Marriage Registration guidance across Delhi NCR."
        path={ROUTES.contact}
      />

      <PageHero
        breadcrumbs={[{label: 'Contact Us'}]}
        kicker="Private Enquiries · Delhi NCR"
        title="Contact Mera Bandhan"
        description="Reach out for a confidential initial consultation regarding court marriage, Arya Samaj ceremonies, inter-caste or inter-religion procedures, and marriage registration documentation."
        showActions={false}
      />

      <section className="py-14 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Channels */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#1B6B44]">
                <MessageCircle className="h-5 w-5" />
                <h2 className="text-2xl font-semibold text-[#681C32]">WhatsApp Consultation</h2>
              </div>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Send a pre-filled WhatsApp enquiry for swift initial guidance regarding your specific service.
              </p>
              <p className="text-sm font-medium text-[#292929] tabular-nums">
                {SITE_CONFIG.whatsappRaw}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B6B44] hover:bg-[#155536] text-[#FFFFFF] px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#681C32]">
                <Phone className="h-5 w-5" />
                <h3 className="text-xl font-semibold">Direct Call</h3>
              </div>
              <p className="text-sm font-medium text-[#292929] tabular-nums">
                {SITE_CONFIG.phoneRaw}
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#681C32] hover:bg-[#4E1324] text-[#FFF9F0] px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <Phone className="h-4 w-4 text-[#E8D7B2]" />
                Call {SITE_CONFIG.phoneRaw}
              </a>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-4 text-sm text-[#5C534E]">
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#8C6A27] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#292929]">Email</p>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#681C32] hover:underline break-all">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#8C6A27] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#292929]">Service Region</p>
                  <p>Delhi, Gurugram, Noida, Ghaziabad & Faridabad (private consultations by enquiry)</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 pt-3 border-t border-[#681C32]/10">
                <Lock className="h-4 w-4 text-[#8C6A27] shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed">{SITE_CONFIG.privacyStatement}</p>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
