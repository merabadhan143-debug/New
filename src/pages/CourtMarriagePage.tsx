import {ArrowRight, CheckCircle2, Info} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {IMAGES, SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {FAQS} from '../data/faqsData';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {DocumentsChecklist} from '../components/DocumentsChecklist';
import {FaqAccordion} from '../components/FaqAccordion';
import {EnquiryForm} from '../components/EnquiryForm';

export function CourtMarriagePage() {
  const courtFaqs = FAQS.filter((f) => f.category === 'Court Marriage' || f.id === 'faq-8');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Court Marriage Guidance in Delhi',
    serviceType: 'Court Marriage Consultancy',
    provider: {'@type': 'Organization', name: SITE_CONFIG.brandName},
    areaServed: 'Delhi NCR',
    description:
      'Detailed guidance on the Special Marriage Act, 1954, eligibility, documents required, statutory notice period, witnesses, and marriage certificate process in Delhi.',
  };

  return (
    <>
      <SeoHead
        title="Court Marriage in Delhi – Special Marriage Act, 1954 Guide | Mera Bandhan"
        description="Complete guide to court marriage in Delhi under the Special Marriage Act, 1954. Check eligibility, documents, age limits, 30-day notice period, witnesses, and registration steps."
        path={ROUTES.courtMarriage}
        structuredData={structuredData}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Services', path: ROUTES.procedure},
          {label: 'Court Marriage in Delhi'},
        ]}
        kicker="Special Marriage Act, 1954 · Delhi NCR"
        title="Court Marriage in Delhi: Clear Lawful Guidance Step by Step"
        description="Understand eligibility conditions, documentation requirements, the mandatory 30-day statutory notice period, witness rules, and official marriage registration before the Marriage Officer."
        image={IMAGES.courtMarriage}
        imageAlt="Indian couple signing an official marriage register with a fountain pen"
        whatsappService="Court Marriage in Delhi"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Overview & Eligibility */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
                What Is the Special Marriage Act, 1954?
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                The Special Marriage Act, 1954 is a secular Indian law enabling two consenting eligible adults to enter into a legally valid civil marriage regardless of caste, religion, or community. Neither partner is required to change their religion to marry under this Act.
              </p>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                Court marriage involves submitting a formal Notice of Intended Marriage to the competent Marriage Officer in the district where at least one partner has resided for a continuous period of at least 30 days immediately preceding the notice. After completing the statutory 30-day notice period and verification, the marriage is solemnized before the Marriage Officer in the presence of three adult witnesses, and an official marriage certificate is issued.
              </p>
              <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-5 flex items-start gap-3">
                <Info className="h-5 w-5 text-[#8C6A27] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#5C534E] leading-relaxed">
                  Statutory requirements, document checks, and final appointment timelines depend strictly on the applicable legal procedure, district office schedule, and individual circumstances. We never promise bypassing statutory notice periods.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">Court Marriage Eligibility</h3>
              <ul className="space-y-3 text-sm text-[#292929]">
                {[
                  'Minimum age: Bride must be 18+ years; Groom must be 21+ years.',
                  'Neither partner may have a living spouse from an existing valid marriage.',
                  'Both parties must be capable of giving valid, free consent.',
                  'Parties must not fall within prohibited degrees of relationship (unless permitted by custom).',
                  'At least one party must meet the 30-day residence requirement in the district where the notice is filed.',
                  'Three adult witnesses with valid identity proofs must attend solemnization.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                    <span className="leading-relaxed text-[#5C534E]">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Specialized Scenarios */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-3">
              <h3 className="text-2xl font-semibold text-[#681C32]">Inter-Caste Marriage</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Consenting adult couples from different castes may marry under either personal law or the Special Marriage Act, 1954. We provide calm, privacy-conscious documentation support.
              </p>
              <Link to={ROUTES.interCaste} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Read Inter-Caste Guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
            <article className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-3">
              <h3 className="text-2xl font-semibold text-[#681C32]">Inter-Religion Marriage</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                The Special Marriage Act enables couples from different faiths to marry civilly without religious conversion, subject to statutory notice and verification procedures.
              </p>
              <Link to={ROUTES.interReligion} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Read Inter-Religion Guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
            <article className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-3">
              <h3 className="text-2xl font-semibold text-[#681C32]">Different-State Couples</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Couples from outside Delhi may file in Delhi if either partner has resided within the concerned Marriage Officer’s jurisdiction for at least 30 days prior to the notice date.
              </p>
              <Link to={ROUTES.documents} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Check Residence Proofs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          </div>

          {/* Interactive Documents Checklist */}
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[#681C32]">
              Documents Required for Bride, Groom & Witnesses
            </h2>
            <DocumentsChecklist />
          </div>

          {/* FAQs */}
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[#681C32]">
              Court Marriage Frequently Asked Questions
            </h2>
            <FaqAccordion items={courtFaqs} />
          </div>

          <EnquiryForm
            defaultService="Court Marriage"
            heading="Enquire About Court Marriage in Delhi"
            subheading="Share your details for a confidential review of eligibility, residence proofs, and procedural timelines."
          />
        </div>
      </section>
    </>
  );
}
