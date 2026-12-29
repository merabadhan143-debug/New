import {
  ArrowRight,
  Building2,
  Compass,
  FileCheck2,
  HeartHandshake,
  Lock,
  MessageCircle,
  Phone,
  Scale,
  ScrollText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {Link, useRouter} from '../context/RouterContext';
import {useContactActions} from '../context/ContactActionContext';
import {IMAGES, SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {ALL_DELHI_AREA_LIST, DELHI_HUB_PAGES, REGIONAL_CITY_PAGES} from '../data/locationsData';
import {FAQS} from '../data/faqsData';
import {SeoHead} from '../components/SeoHead';
import {SafeImage} from '../components/SafeImage';
import {DocumentsChecklist} from '../components/DocumentsChecklist';
import {FaqAccordion} from '../components/FaqAccordion';
import {EnquiryForm} from '../components/EnquiryForm';

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Professional Marriage Guidance',
    desc: 'Clear, calm, and structured consultations helping couples understand which Indian marriage law fits their circumstances.',
    icon: Scale,
  },
  {
    num: '02',
    title: 'Confidential Assistance',
    desc: 'Your personal story, family context, and documents are treated with strict discretion and never shared publicly.',
    icon: Lock,
  },
  {
    num: '03',
    title: 'Transparent Documentation Support',
    desc: 'Honest checklists and document verification awareness so you know what to prepare before approaching authorities.',
    icon: FileCheck2,
  },
  {
    num: '04',
    title: 'Delhi NCR Coverage',
    desc: 'Consultancy support tailored for couples across Delhi, Gurugram, Noida, Ghaziabad, and Faridabad.',
    icon: Compass,
  },
  {
    num: '05',
    title: 'Step-by-Step Legal Guidance',
    desc: 'Plain-language explanations of notices, witness requirements, ceremonies, and formal registration stages.',
    icon: ScrollText,
  },
  {
    num: '06',
    title: 'Dedicated Customer Support',
    desc: 'Responsive guidance over WhatsApp, phone enquiries, and scheduled consultations from first question onward.',
    icon: HeartHandshake,
  },
];

const MAIN_SERVICES = [
  {
    title: 'Court Marriage in Delhi',
    path: ROUTES.courtMarriage,
    image: IMAGES.courtMarriage,
    alt: 'Indian couple signing a formal marriage register with a fountain pen',
    serviceKey: 'Court Marriage',
    desc: 'Complete procedural guidance under the Special Marriage Act, 1954—covering eligibility, 30-day statutory notice, witness readiness, and certificate steps.',
  },
  {
    title: 'Arya Samaj Marriage',
    path: ROUTES.aryaSamaj,
    image: IMAGES.aryaSamaj,
    alt: 'Traditional Arya Samaj Vedic marriage sacred fire havan ceremony',
    serviceKey: 'Arya Samaj Marriage',
    desc: 'Accurate eligibility overview for Vedic Arya Samaj ceremonies, required documentation, witness rules, and subsequent government marriage registration guidance.',
  },
  {
    title: 'Marriage Registration',
    path: ROUTES.registration,
    image: IMAGES.registration,
    alt: 'Organized cream cotton document folders tied with gold ribbon and brass fountain pen',
    serviceKey: 'Marriage Registration',
    desc: 'Documentation assistance for registering an already solemnized traditional wedding or completing registration after an Arya Samaj marriage ceremony.',
  },
  {
    title: 'Inter-Caste Marriage',
    path: ROUTES.interCaste,
    image: IMAGES.interfaith,
    alt: 'Modern Indian couple walking hand in hand beneath sunlit stone arches',
    serviceKey: 'Inter-Caste Marriage',
    desc: 'Privacy-conscious, law-aware guidance helping consenting adult couples from different castes navigate civil or personal-law marriage routes with confidence.',
  },
  {
    title: 'Inter-Religion Marriage',
    path: ROUTES.interReligion,
    image: null,
    alt: 'Inter-religion marriage guidance under Special Marriage Act',
    serviceKey: 'Inter-Religion Marriage',
    desc: 'Secular Special Marriage Act, 1954 consultation explaining notice requirements, eligibility verification, and documentation without requiring religious conversion.',
  },
  {
    title: 'Marriage Certificate Assistance',
    path: ROUTES.urgent,
    image: null,
    alt: 'Marriage certificate and urgent documentation readiness assistance',
    serviceKey: 'Other Legal Marriage Assistance',
    desc: 'Structured preparation for official marriage certificate applications and time-sensitive documentation readiness—strictly adhering to lawful statutory procedures.',
  },
];

const COURT_STEPS = [
  {step: '01', title: 'Initial Consultation', desc: 'Discuss your backgrounds, current locations, and preferred marriage route confidentially.'},
  {step: '02', title: 'Eligibility Verification', desc: 'Confirm minimum age (21+ groom, 18+ bride), marital status, and jurisdictional requirements.'},
  {step: '03', title: 'Document Preparation', desc: 'Organize age, identity, address proofs, photographs, affidavits, and witness ID records.'},
  {step: '04', title: 'Application & Legal Formalities', desc: 'Submit the Notice of Intended Marriage to the competent Marriage Officer with supporting records.'},
  {step: '05', title: 'Statutory Notice & Waiting Period', desc: 'Complete the mandatory 30-day statutory notice period required under the Special Marriage Act, 1954.'},
  {step: '06', title: 'Solemnization & Registration', desc: 'Appear with three adult witnesses for marriage solemnization and entry in the Marriage Certificate Book.'},
  {step: '07', title: 'Marriage Certificate', desc: 'Receive the official marriage certificate issued by the competent government Marriage Officer.'},
];

const ARYA_STEPS = [
  {step: '01', title: 'Initial Consultation', desc: 'Review whether both partners meet personal-law eligibility for an Arya Samaj ceremony.'},
  {step: '02', title: 'Eligibility Verification', desc: 'Confirm legal age, single/divorced/widowed status, and applicable religious eligibility rules.'},
  {step: '03', title: 'Document Verification', desc: 'Check age, identity, residence proofs, photographs, and witness identification in advance.'},
  {step: '04', title: 'Ceremony Scheduling', desc: 'Coordinate a suitable date and time for a calm, dignified ceremony.'},
  {step: '05', title: 'Arya Samaj Marriage Ceremony', desc: 'Traditional Vedic solemnization conducted before witnesses in accordance with prescribed rituals.'},
  {step: '06', title: 'Certificate & Registration Guidance', desc: 'Receive the temple ceremony certificate followed by guidance for official government registration.'},
];

const DELHI_HUB_SLUG_MAP: Record<string, string> = Object.fromEntries(
  DELHI_HUB_PAGES.map((h) => [h.name, h.slug])
);

export function HomePage() {
  const {navigate} = useRouter();
  const {openWhatsApp} = useContactActions();

  const homeFaqs = FAQS.slice(0, 7);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Marriage Consultancy & Legal Marriage Documentation Guidance',
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      slogan: SITE_CONFIG.tagline,
    },
    areaServed: ['Delhi', 'Gurugram', 'Noida', 'Ghaziabad', 'Faridabad'],
    description:
      'Confidential guidance for Court Marriage under the Special Marriage Act, Arya Samaj Marriage, Inter-Caste and Inter-Religion Marriage, and Marriage Registration across Delhi NCR.',
  };

  return (
    <>
      <SeoHead
        title="Mera Bandhan – Court Marriage & Arya Samaj Guidance in Delhi NCR"
        description="Your Love. Your Marriage. Our Guidance. Confidential consultancy for Court Marriage, Arya Samaj Marriage, and Marriage Registration across Delhi, Gurugram, Noida, Ghaziabad & Faridabad."
        path={ROUTES.home}
        structuredData={structuredData}
      />

      {/* SECTION 2: HERO BANNER */}
      <section className="relative bg-[#FFFFFF] border-b border-[#681C32]/10 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#8C6A27]">
                Delhi NCR Marriage Consultancy · Confidential Legal Guidance
              </p>

              <h1 className="text-[clamp(2.35rem,4.1vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#681C32]">
                Love Deserves Legal Recognition. We Help You Take the Right Step.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#5C534E] max-w-xl">
                Professional guidance for Court Marriage, Arya Samaj Marriage and Marriage Registration across Delhi NCR.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('#enquiry-form')}
                  className="inline-flex items-center justify-center rounded-lg bg-[#681C32] hover:bg-[#4E1324] text-[#FFF9F0] px-5 py-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Free Consultation
                </button>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#681C32]/25 hover:bg-[#F5ECEE] text-[#681C32] px-5 py-3.5 text-sm font-medium transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE_CONFIG.phoneRaw}
                </a>
                <button
                  type="button"
                  onClick={() => openWhatsApp('Court Marriage & Legal Guidance')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B6B44] hover:bg-[#155536] text-[#FFFFFF] px-5 py-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </button>
              </div>

              <div className="pt-4 border-t border-[#681C32]/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C534E]">
                <span>“{SITE_CONFIG.tagline}”</span>
                <span aria-hidden="true">·</span>
                <span>Delhi · Gurugram · Noida · Ghaziabad · Faridabad</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full">
                <SafeImage
                  src={IMAGES.heroCouple}
                  alt="Elegant modern Indian couple dressed in deep maroon saree and ivory sherwani standing in a sunlit Delhi sandstone courtyard"
                  fallbackTitle="Mera Bandhan"
                  loading="eager"
                  className="aspect-[16/10] lg:aspect-auto lg:h-full w-full rounded-xl border border-[#C6A15B]/35 shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE MERA BANDHAN? */}
      <section className="py-16 sm:py-24 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#8C6A27]">Our Commitment</p>
            <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] font-semibold text-[#681C32] leading-tight">
              Why Choose Mera Bandhan?
            </h2>
            <div className="motif-divider pt-1" aria-hidden="true">
              <span className="motif-diamond" />
            </div>
            <p className="text-[15px] text-[#5C534E] leading-relaxed">
              We focus on clarity, privacy, and honest legal awareness—guiding couples through every procedural requirement with respect and transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.num}
                  className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/28 p-7 space-y-3 hover:border-[#C6A15B]/70 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-2xl font-semibold text-[#C6A15B] tabular-nums">
                      {item.num}
                    </span>
                    <Icon className="h-5 w-5 text-[#681C32]" strokeWidth={1.6} />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#292929] leading-snug">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5C534E]">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR MAIN SERVICES */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-b border-[#681C32]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#8C6A27]">Guidance & Support</p>
              <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] font-semibold text-[#681C32] leading-tight">
                Our Main Marriage Services
              </h2>
              <p className="text-[15px] text-[#5C534E] leading-relaxed">
                Dedicated guidance tailored to your personal law, family situation, and residency jurisdiction across Delhi NCR.
              </p>
            </div>
            <Link
              to={ROUTES.procedure}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Compare Marriage Procedures
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {MAIN_SERVICES.map((svc, idx) => (
              <article
                key={svc.title}
                className="rounded-xl bg-[#FFF9F0] border border-[#C6A15B]/30 overflow-hidden flex flex-col justify-between hover:border-[#681C32]/35 transition-colors"
              >
                <div>
                  {svc.image ? (
                    <SafeImage
                      src={svc.image}
                      alt={svc.alt}
                      fallbackTitle={svc.title}
                      className="aspect-[4/3] w-full border-b border-[#C6A15B]/20"
                    />
                  ) : (
                    <div className="aspect-[4/3] w-full bg-gradient-to-br from-[#681C32] via-[#5A172B] to-[#3B0E1C] p-7 flex flex-col justify-between border-b border-[#C6A15B]/30">
                      <div className="flex items-center justify-between text-[#E8D7B2]">
                        <span className="font-editorial text-3xl font-semibold tabular-nums">
                          0{idx + 1}
                        </span>
                        {idx === 4 ? (
                          <Users className="h-6 w-6" strokeWidth={1.5} />
                        ) : (
                          <ShieldCheck className="h-6 w-6" strokeWidth={1.5} />
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs text-[#E8D7B2]/85">Legal Awareness · Delhi NCR</p>
                        <p className="font-editorial text-2xl font-semibold text-[#FFF9F0] leading-snug">
                          {svc.title}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="p-6 space-y-2.5">
                    <h3 className="text-2xl font-semibold text-[#681C32] leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5C534E]">{svc.desc}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex flex-wrap items-center gap-3 border-t border-[#681C32]/8">
                  <Link
                    to={svc.path}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:text-[#4E1324] whitespace-nowrap"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="text-[#C6A15B]" aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(svc.serviceKey)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B6B44] hover:text-[#155536] cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Enquiry
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COURT MARRIAGE PROCESS */}
      <section className="py-16 sm:py-24 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#8C6A27]">
                Special Marriage Act, 1954
              </p>
              <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] font-semibold text-[#681C32] leading-tight">
                Court Marriage Process in Delhi NCR
              </h2>
              <p className="text-[15px] text-[#5C534E] leading-relaxed max-w-2xl">
                A transparent 7-step overview of how civil court marriages proceed under the Special Marriage Act, 1954. Timelines and appointments depend on statutory notice requirements and the competent Marriage Officer.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to={ROUTES.procedure}
                className="inline-flex items-center gap-2 rounded-lg border border-[#681C32]/25 bg-[#FFFFFF] hover:bg-[#F5ECEE] px-5 py-2.5 text-sm font-medium text-[#681C32] transition-colors"
              >
                View Full Procedure Guide
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COURT_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-2.5"
              >
                <span className="font-editorial text-3xl font-semibold text-[#C6A15B] tabular-nums block leading-none">
                  {item.step}
                </span>
                <h3 className="text-xl font-semibold text-[#681C32] leading-snug">{item.title}</h3>
                <p className="text-sm text-[#5C534E] leading-relaxed">{item.desc}</p>
              </li>
            ))}
            <li className="rounded-xl bg-[#681C32] text-[#FFF9F0] p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-[#E8D7B2]">Important Distinction</p>
                <h3 className="text-xl font-semibold leading-snug">
                  Civil Marriage vs. Existing Marriage Registration
                </h3>
                <p className="text-xs leading-relaxed text-[#FFF9F0]/85">
                  The 30-day statutory notice applies to marriages solemnized under the Special Marriage Act. Couples whose marriage is already solemnized follow a separate registration procedure before the Registrar.
                </p>
              </div>
              <Link
                to={ROUTES.registration}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8D7B2] hover:underline underline-offset-4"
              >
                Explore Registration Steps
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* SECTION 6: ARYA SAMAJ MARRIAGE PROCESS */}
      <section className="py-16 sm:py-24 bg-[#681C32] text-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#E8D7B2]">
                Vedic Ceremony & Registration Clarity
              </p>
              <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] font-semibold text-[#FFF9F0] leading-tight">
                Arya Samaj Marriage Process
              </h2>
              <p className="text-[15px] text-[#FFF9F0]/85 leading-relaxed max-w-2xl">
                For eligible couples marrying under applicable personal-law frameworks, we guide you through eligibility verification, ceremony scheduling, and follow-up government registration.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to={ROUTES.aryaSamaj}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFF9F0] hover:bg-[#F4EBD8] text-[#681C32] px-5 py-2.5 text-sm font-medium transition-colors"
              >
                Read Arya Samaj Eligibility
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ARYA_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-xl bg-[#FFFFFF]/8 border border-[#C6A15B]/35 p-6 space-y-2.5"
              >
                <span className="font-editorial text-2xl font-semibold text-[#E8D7B2] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="text-2xl font-semibold text-[#FFF9F0] leading-snug">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#FFF9F0]/80">{item.desc}</p>
              </li>
            ))}
          </ol>

          <p className="text-xs text-[#E8D7B2]/90 max-w-3xl leading-relaxed">
            Note on eligibility: Arya Samaj marriage procedures apply strictly to eligible parties under applicable Indian personal laws. Not every inter-religious marriage can automatically be solemnized under Arya Samaj procedures—our team explains lawful options transparently.
          </p>
        </div>
      </section>

      {/* SECTION 7: DOCUMENTS REQUIRED */}
      <section className="py-16 sm:py-24 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#8C6A27]">Interactive Preparation</p>
              <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] font-semibold text-[#681C32] leading-tight">
                Documents Required Checklist
              </h2>
              <p className="text-[15px] text-[#5C534E] leading-relaxed">
                Check off the documents you already have ready for bride, groom, and witnesses. Requirements may vary by applicable marriage act and district jurisdiction.
              </p>
            </div>
            <Link
              to={ROUTES.documents}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Full Document Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <DocumentsChecklist />
        </div>
      </section>

      {/* SECTION 8: AREAS WE SERVE */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-b border-[#681C32]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#8C6A27]">Regional Coverage</p>
            <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] font-semibold text-[#681C32] leading-tight">
              Areas We Serve Across Delhi NCR
            </h2>
            <div className="motif-divider pt-1" aria-hidden="true">
              <span className="motif-diamond" />
            </div>
            <p className="text-[15px] text-[#5C534E] leading-relaxed">
              Independent marriage consultancy supporting couples across Delhi, Gurugram, Noida, Ghaziabad, and Faridabad through confidential consultations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Delhi card */}
            <div className="md:col-span-2 lg:col-span-1 rounded-xl bg-[#FFF9F0] border border-[#C6A15B]/35 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#681C32]/10 pb-3">
                <h3 className="text-2xl font-semibold text-[#681C32]">Delhi</h3>
                <Building2 className="h-5 w-5 text-[#8C6A27]" strokeWidth={1.6} />
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-[#292929]">
                {ALL_DELHI_AREA_LIST.map((area) => {
                  const hubSlug = DELHI_HUB_SLUG_MAP[area];
                  return hubSlug ? (
                    <Link
                      key={area}
                      to={`/locations/${hubSlug}`}
                      className="underline decoration-[#C6A15B]/60 underline-offset-4 hover:text-[#681C32] transition-colors"
                    >
                      {area}
                    </Link>
                  ) : (
                    <span key={area} className="text-[#5C534E]">
                      {area}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* NCR City cards */}
            {(['gurugram', 'noida', 'ghaziabad', 'faridabad'] as const).map((key) => {
              const city = REGIONAL_CITY_PAGES[key];
              return (
                <div
                  key={city.slug}
                  className="rounded-xl bg-[#FFF9F0] border border-[#C6A15B]/30 p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[#681C32]/10 pb-3">
                      <div>
                        <h3 className="text-2xl font-semibold text-[#681C32]">{city.city}</h3>
                        <p className="text-xs text-[#8C6A27]">{city.stateLabel}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#5C534E] leading-relaxed">
                      {city.areas.join(' · ')}
                    </p>
                  </div>
                  <Link
                    to={city.routePath}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4 pt-2"
                  >
                    Marriage Services in {city.city}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}

            {/* Consultation overview tile */}
            <div className="rounded-xl bg-[#F5ECEE] border border-[#681C32]/15 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#8C6A27]">Transparency Notice</p>
                <h3 className="text-2xl font-semibold text-[#681C32]">
                  Consultancy Across NCR
                </h3>
                <p className="text-sm text-[#5C534E] leading-relaxed">
                  We support couples remotely and via scheduled private consultations throughout Delhi NCR. We do not claim physical branch offices in every listed locality.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openWhatsApp('Marriage Consultation', 'Delhi NCR')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#681C32] hover:underline underline-offset-4 cursor-pointer self-start"
              >
                <MessageCircle className="h-4 w-4 text-[#1B6B44]" />
                Check Guidance for Your Area
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & CONSULTATION FORM */}
      <section className="py-16 sm:py-24 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#8C6A27]">Common Questions</p>
              <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-semibold text-[#681C32] leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm leading-relaxed text-[#5C534E]">
                Accurate, straightforward answers covering court marriage eligibility, notice periods, Arya Samaj procedures, and marriage registration.
              </p>
              <Link
                to={ROUTES.faqs}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4 pt-1"
              >
                View All {FAQS.length} FAQs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-8 border-t border-[#681C32]/12">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#8C6A27]">Get in Touch</p>
              <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-semibold text-[#681C32] leading-tight">
                Begin With a Private Conversation
              </h2>
              <p className="text-sm leading-relaxed text-[#5C534E]">
                Whether you are comparing civil court marriage vs. Arya Samaj marriage, or preparing documents for registration, our team provides honest, step-by-step guidance.
              </p>
              <SafeImage
                src={IMAGES.office}
                alt="Serene private marriage consultancy lounge in New Delhi with walnut desk and ivory chairs"
                fallbackTitle="Private Consultation"
                className="aspect-[4/3] w-full rounded-xl border border-[#C6A15B]/30 hidden lg:block"
              />
            </div>
            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
