import {CheckCircle2, FileText, Landmark, Stamp} from 'lucide-react';
import {IMAGES, SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {DocumentsChecklist} from '../components/DocumentsChecklist';
import {EnquiryForm} from '../components/EnquiryForm';

export function MarriageRegistrationPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Marriage Registration Assistance in Delhi',
    serviceType: 'Marriage Certificate & Registration Documentation',
    provider: {'@type': 'Organization', name: SITE_CONFIG.brandName},
    areaServed: 'Delhi NCR',
  };

  return (
    <>
      <SeoHead
        title="Marriage Registration in Delhi – Certificate Guidance | Mera Bandhan"
        description="Get documentation guidance for marriage registration in Delhi NCR, including registration after Arya Samaj marriage and registration of existing traditional weddings."
        path={ROUTES.registration}
        structuredData={structuredData}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Services', path: ROUTES.procedure},
          {label: 'Marriage Registration in Delhi'},
        ]}
        kicker="Official Registration Documentation Support"
        title="Marriage Registration & Certificate Assistance in Delhi NCR"
        description="Whether you recently solemnized an Arya Samaj marriage or need to formally register an earlier wedding, we guide you through paperwork, verification expectations, and authority procedures."
        image={IMAGES.registration}
        imageAlt="Organized ivory legal folders tied with a royal gold ribbon and brass fountain pen"
        whatsappService="Marriage Registration"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: 'Registration After Arya Samaj Marriage',
                desc: 'We help organize your ceremony certificate, photographs, priest declaration/affidavit, witness details, and identity documents for submission to the competent Registrar.',
              },
              {
                icon: Landmark,
                title: 'Registration of an Existing Marriage',
                desc: 'Couples whose traditional Hindu, Sikh, Jain, Buddhist, Muslim, or Christian wedding has already taken place receive clear checklists covering invitation cards, photos, and delayed-registration notes.',
              },
              {
                icon: Stamp,
                title: 'Marriage Certificate Applications',
                desc: 'Official marriage certificates are indispensable for passports, spouse visas, joint banking, and legal records. We help ensure spelling consistency across all IDs before filing.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-3">
                  <Icon className="h-5 w-5 text-[#681C32]" strokeWidth={1.6} />
                  <h2 className="text-2xl font-semibold text-[#681C32] leading-snug">{card.title}</h2>
                  <p className="text-sm text-[#5C534E] leading-relaxed">{card.desc}</p>
                </article>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 sm:p-9 space-y-5">
            <h2 className="text-3xl font-semibold text-[#681C32]">
              How Government Registration Procedures Work
            </h2>
            <p className="text-[15px] text-[#5C534E] leading-relaxed max-w-3xl">
              An official marriage certificate is issued solely by the competent government Registrar (such as the Sub-Divisional Magistrate or Marriage Registration Officer having jurisdiction). While exact forms vary between Delhi NCT, Haryana (Gurugram/Faridabad), and Uttar Pradesh (Noida/Ghaziabad), most applications include:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#5C534E]">
              {[
                'Preparing and cross-checking identity, age, and address proofs of both spouses.',
                'Assembling proof of solemnization (wedding photographs, invitation card, or temple certificate).',
                'Submitting the online/prescribed application under the applicable marriage act.',
                'Attending verification/appointment with eligible adult witnesses carrying original IDs.',
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#5C534E] pt-2 border-t border-[#681C32]/10">
              {SITE_CONFIG.legalDisclaimer}
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[#681C32]">Prepare Your Documents</h2>
            <DocumentsChecklist />
          </div>

          <EnquiryForm
            defaultService="Marriage Registration"
            heading="Request Marriage Registration Guidance"
            subheading="Tell us when and where your marriage took place so we can outline your documentation checklist."
          />
        </div>
      </section>
    </>
  );
}
