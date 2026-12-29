import {AlertTriangle, ArrowRight, CheckCircle2} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {IMAGES, SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {FAQS} from '../data/faqsData';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {FaqAccordion} from '../components/FaqAccordion';
import {EnquiryForm} from '../components/EnquiryForm';

export function AryaSamajPage() {
  const aryaFaqs = FAQS.filter((f) => f.category === 'Arya Samaj' || f.id === 'faq-13');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Arya Samaj Marriage Guidance in Delhi',
    serviceType: 'Arya Samaj Marriage Consultancy',
    provider: {'@type': 'Organization', name: SITE_CONFIG.brandName},
    areaServed: 'Delhi NCR',
    description:
      'Accurate guidance on Arya Samaj marriage eligibility, Vedic ceremony steps, documentation, legal recognition, and follow-up government marriage registration.',
  };

  return (
    <>
      <SeoHead
        title="Arya Samaj Marriage in Delhi – Eligibility & Registration | Mera Bandhan"
        description="Accurate guidance on Arya Samaj marriage in Delhi: who can marry, documents required, Vedic ceremony process, legal recognition, and post-ceremony government registration."
        path={ROUTES.aryaSamaj}
        structuredData={structuredData}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Services', path: ROUTES.procedure},
          {label: 'Arya Samaj Marriage in Delhi'},
        ]}
        kicker="Vedic Ceremony & Personal-Law Guidance"
        title="Arya Samaj Marriage in Delhi: Ceremony, Eligibility & Legal Clarity"
        description="Understand what an Arya Samaj marriage entails, who is legally eligible, required documents, and how to pursue official government registration after the ceremony."
        image={IMAGES.aryaSamaj}
        imageAlt="Traditional Arya Samaj Vedic marriage sacred fire havan ceremony with marigold flowers"
        whatsappService="Arya Samaj Marriage in Delhi"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
                What Is an Arya Samaj Marriage?
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                An Arya Samaj marriage is a simplified Vedic wedding ceremony solemnized according to Arya Samaj traditions before sacred fire (Havan) with Sanskrit mantras translated into clear vows. It is valued by many families and couples for its dignity, minimal formality, and inclusivity across castes among eligible participants.
              </p>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                Following the ceremony, the Arya Samaj Mandir issues a ceremony certificate recording the date and solemnization. Because official agencies, passport offices, and foreign embassies typically require a government-issued marriage certificate, couples are strongly encouraged to register the marriage before the competent Registrar of Marriages after the ceremony.
              </p>

              <div className="rounded-xl bg-[#FDF6E8] border border-[#C6A15B]/55 p-5 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-[#8C6A27] shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm text-[#292929]">
                  <p className="font-semibold">Important Legal Clarification on Inter-Religion Marriages</p>
                  <p className="text-xs sm:text-sm text-[#5C534E] leading-relaxed">
                    Not every inter-religious marriage can automatically be performed under Arya Samaj procedures. Arya Samaj marriages operate within applicable personal-law frameworks (primarily for eligible Hindus, Buddhists, Jains, and Sikhs). Couples of different faiths should understand legal eligibility carefully and consider the secular Special Marriage Act, 1954 where applicable.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">Who Can Marry Through Arya Samaj?</h3>
              <ul className="space-y-3 text-sm text-[#5C534E]">
                {[
                  'Groom must have completed 21 years; Bride must have completed 18 years.',
                  'Both parties must satisfy applicable personal-law eligibility (typically Hindu, Buddhist, Jain, or Sikh).',
                  'Inter-caste couples meeting applicable personal-law criteria are eligible.',
                  'Neither partner should have a living spouse from a previous subsisting marriage.',
                  'Consenting adults must be of sound mind and outside prohibited degrees of relationship.',
                  'Remarriage applicants must present certified divorce decrees or spouse death certificates.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ceremony & Documents Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">Documents Typically Needed</h3>
              <ul className="space-y-2 text-sm text-[#5C534E] list-disc pl-5">
                <li>Age proof for both partners (Class 10 certificate, birth certificate, or passport).</li>
                <li>Valid government identity and address proofs (Aadhaar, voter ID, passport, etc.).</li>
                <li>Recent passport-size color photographs of bride and groom.</li>
                <li>Marital status affidavit or supporting decree/death certificate where applicable.</li>
                <li>Two adult witnesses with original government ID proof and photographs.</li>
              </ul>
              <Link to={ROUTES.documents} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Open Full Interactive Checklist <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">Subsequent Government Registration</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                After completion of a valid Arya Samaj marriage ceremony, the couple submits a formal marriage registration application before the competent Registrar of Marriages (such as the concerned SDM office or district authority) along with the ceremony certificate, wedding photographs, witness records, and ID proofs.
              </p>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Issuance of an official government marriage certificate remains strictly subject to authority verification and applicable state rules.
              </p>
              <Link to={ROUTES.registration} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Explore Marriage Registration <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[#681C32]">Arya Samaj Marriage FAQs</h2>
            <FaqAccordion items={aryaFaqs} />
          </div>

          <EnquiryForm
            defaultService="Arya Samaj Marriage"
            heading="Enquire About Arya Samaj Marriage Guidance"
            subheading="Let us review your eligibility, document readiness, and post-ceremony registration pathway confidentially."
          />
        </div>
      </section>
    </>
  );
}
