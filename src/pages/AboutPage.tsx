import {ArrowRight, Lock, Scale, ShieldCheck, Users} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {IMAGES, SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Mera Bandhan – Marriage Consultancy in Delhi NCR"
        description="Learn about Mera Bandhan's mission to provide honest, confidential marriage consultancy, court marriage guidance, and documentation assistance across Delhi NCR."
        path={ROUTES.about}
      />

      <PageHero
        breadcrumbs={[{label: 'About Mera Bandhan'}]}
        kicker="Our Story & Values"
        title="Dignified, Transparent Guidance for Every Couple’s Next Chapter"
        description="Mera Bandhan is a marriage consultancy dedicated to helping couples across Delhi NCR understand Indian marriage laws clearly, prepare accurate documentation, and navigate formal procedures with peace of mind."
        image={IMAGES.office}
        imageAlt="Serene boutique marriage consultancy room in New Delhi with warm teak desk and natural daylight"
        whatsappService="General Marriage Consultation"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32] leading-tight">
                “{SITE_CONFIG.tagline}”
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[15px] leading-relaxed text-[#5C534E]">
              <p>
                Deciding to formalize a marriage is deeply personal—and often surrounded by confusing information online. Couples frequently encounter conflicting claims about waiting periods, temple certificates, witness rules, and inter-religion eligibility.
              </p>
              <p>
                Mera Bandhan was created to offer the exact opposite: calm, honest, law-aware consultancy. We walk couples through the real requirements under the Special Marriage Act, 1954, the Hindu Marriage Act, 1955, and applicable Delhi NCR registration procedures so you can move forward responsibly and confidently.
              </p>
              <p>
                We strictly avoid misleading promises. We do not claim government affiliation, never invent success metrics or credentials, never promote bypassing statutory waiting periods, and never handle fabricated documents.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Scale,
                title: 'Legal Awareness First',
                desc: 'Every recommendation aligns with applicable Indian marriage statutes and eligibility rules.',
              },
              {
                icon: Lock,
                title: 'Complete Confidentiality',
                desc: 'Sensitive personal details and enquiries are protected and never shared or exposed publicly.',
              },
              {
                icon: ShieldCheck,
                title: 'Honest Expectations',
                desc: 'We explain statutory notice periods and authority verification clearly before you proceed.',
              },
              {
                icon: Users,
                title: 'Respect for All Couples',
                desc: 'Supportive, judgment-free guidance for inter-caste, inter-religion, and inter-state couples.',
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-3">
                  <Icon className="h-5 w-5 text-[#681C32]" strokeWidth={1.6} />
                  <h3 className="text-2xl font-semibold text-[#292929]">{val.title}</h3>
                  <p className="text-sm text-[#5C534E] leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#F5ECEE] border border-[#681C32]/15 p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-2xl font-semibold text-[#681C32]">Independent Consultancy Role</h3>
              <p className="text-sm text-[#5C534E] leading-relaxed">{SITE_CONFIG.legalDisclaimer}</p>
            </div>
            <Link
              to={ROUTES.disclaimer}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681C32] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Read Legal Disclaimer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="max-w-3xl mx-auto w-full">
            <EnquiryForm
              heading="Speak With Mera Bandhan"
              subheading="Have a question about your eligibility or documents? Send a confidential enquiry below."
            />
          </div>
        </div>
      </section>
    </>
  );
}
