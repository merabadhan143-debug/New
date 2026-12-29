import {ArrowRight, CheckCircle2, Info} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {IMAGES} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

export function InterReligionMarriagePage() {
  return (
    <>
      <SeoHead
        title="Inter-Religion Marriage in Delhi – Special Marriage Act Guide | Mera Bandhan"
        description="Accurate guidance for inter-religion couples in Delhi NCR under the Special Marriage Act, 1954. Understand eligibility, 30-day notice requirements, documents, and registration."
        path={ROUTES.interReligion}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Services', path: ROUTES.procedure},
          {label: 'Inter-Religion Marriage'},
        ]}
        kicker="Special Marriage Act, 1954 · Secular Civil Marriage"
        title="Inter-Religion Marriage Guidance Without Confusion"
        description="The Special Marriage Act, 1954 gives consenting adults of different faiths a clear, secular legal framework to marry in India without changing their religion."
        image={IMAGES.interfaith}
        imageAlt="Modern interfaith Indian couple walking together in soft afternoon light"
        whatsappService="Inter-Religion Marriage"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
                Why the Special Marriage Act Is the Primary Route
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                Unlike personal-law statutes that apply to specific religious communities, the Special Marriage Act, 1954 provides a civil marriage process open to citizens of any religion, faith, or belief system—without requiring religious conversion.
              </p>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                To begin, both partners file a joint Notice of Intended Marriage before the competent Marriage Officer in the district where at least one partner has resided for a minimum of 30 days. The law provides a mandatory 30-day statutory notice period before solemnization can occur in the presence of three adult witnesses.
              </p>
              <div className="rounded-xl bg-[#FDF6E8] border border-[#C6A15B]/50 p-5 flex items-start gap-3">
                <Info className="h-5 w-5 text-[#8C6A27] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#5C534E] leading-relaxed">
                  Please note: We do not falsely claim that inter-religious marriages can automatically bypass the Special Marriage Act or proceed unconditionally under Arya Samaj rules. Every couple receives accurate, statute-compliant guidance.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">Key Requirements Checklist</h3>
              <ul className="space-y-3 text-sm text-[#5C534E]">
                {[
                  'Bride aged 18+ years and Groom aged 21+ years with valid proof of date of birth.',
                  'Valid identity proof and residence proof demonstrating 30-day district residency for at least one partner.',
                  'Neither partner has a living spouse from a subsisting marriage.',
                  'Passport-size photographs and marital status affidavits/supporting decrees where applicable.',
                  'Three adult witnesses carrying original ID proofs on the solemnization date.',
                  'Completion of the statutory 30-day notice period prior to solemnization.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7">
            <div className="space-y-1 max-w-2xl">
              <h3 className="text-2xl font-semibold text-[#681C32]">Compare Every Step Before Applying</h3>
              <p className="text-sm text-[#5C534E]">
                Explore our full 7-step court marriage procedure guide and interactive document checklist.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to={ROUTES.procedure} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Court Marriage Procedure <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to={ROUTES.documents} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Documents Checklist <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <EnquiryForm
            defaultService="Inter-Religion Marriage"
            heading="Request Confidential Inter-Religion Guidance"
            subheading="Share your preferred city and consultation date to discuss applicable statutory procedures privately."
          />
        </div>
      </section>
    </>
  );
}
