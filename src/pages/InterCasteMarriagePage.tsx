import {ArrowRight, CheckCircle2, Lock, Scale} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {IMAGES} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

export function InterCasteMarriagePage() {
  return (
    <>
      <SeoHead
        title="Inter-Caste Marriage Guidance in Delhi NCR | Mera Bandhan"
        description="Private, law-aware guidance for consenting adult couples planning an inter-caste marriage in Delhi NCR. Learn eligibility, court marriage steps, and documentation support."
        path={ROUTES.interCaste}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Services', path: ROUTES.procedure},
          {label: 'Inter-Caste Marriage'},
        ]}
        kicker="Privacy-Conscious Consultancy"
        title="Inter-Caste Marriage Guidance With Dignity & Privacy"
        description="Indian law fully protects the right of consenting eligible adults to marry across castes. Mera Bandhan offers confidential, respectful procedural and documentation guidance."
        image={IMAGES.interfaith}
        imageAlt="Happy modern Indian couple walking hand in hand under sunlit sandstone colonnades"
        whatsappService="Inter-Caste Marriage"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
                Legal Rights & Marriage Pathways for Inter-Caste Couples
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                Two consenting adults who satisfy the statutory minimum age (21 years for the groom and 18 years for the bride) and other eligibility criteria do not legally require caste alignment or parental permission to marry under Indian law.
              </p>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">
                Depending on the personal laws applicable to both partners, inter-caste couples generally proceed either through a civil marriage under the Special Marriage Act, 1954 or a ceremony under applicable personal law (such as the Hindu Marriage Act, 1955 / Arya Samaj ceremony) followed by official government registration.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">How We Assist Quietly & Carefully</h3>
              <ul className="space-y-3 text-sm text-[#5C534E]">
                {[
                  'Private consultations without sharing your enquiry details with third parties.',
                  'Honest comparison of civil court marriage vs. ceremony + registration.',
                  'Complete review of age, ID, address, and witness documentation.',
                  'Clear explanation of statutory waiting periods and notice procedures.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-3">
              <Scale className="h-5 w-5 text-[#681C32]" strokeWidth={1.6} />
              <h3 className="text-2xl font-semibold text-[#681C32]">Civil Court Marriage Option</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Proceed directly before a competent Marriage Officer under the Special Marriage Act, 1954 after submitting the Notice of Intended Marriage and completing the mandatory 30-day notice period.
              </p>
              <Link to={ROUTES.courtMarriage} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Read Court Marriage Guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-3">
              <Lock className="h-5 w-5 text-[#681C32]" strokeWidth={1.6} />
              <h3 className="text-2xl font-semibold text-[#681C32]">Personal-Law Ceremony & Registration</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Where both partners are eligible under applicable personal law (e.g., Hindu Marriage Act), a traditional or Arya Samaj ceremony may be followed by formal registration before the Registrar of Marriages.
              </p>
              <Link to={ROUTES.aryaSamaj} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4">
                Read Arya Samaj Guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <EnquiryForm
            defaultService="Inter-Caste Marriage"
            heading="Book a Confidential Inter-Caste Marriage Consultation"
            subheading="Your details are stored privately and never shared publicly."
          />
        </div>
      </section>
    </>
  );
}
