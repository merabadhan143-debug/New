import {ArrowRight, CheckCircle2, Info} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {REGIONAL_CITY_PAGES} from '../data/locationsData';
import {ROUTES} from '../data/routes';
import {SITE_CONFIG} from '../config/siteConfig';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {FaqAccordion} from '../components/FaqAccordion';
import {EnquiryForm} from '../components/EnquiryForm';

export function RegionalLocationPage({
  cityKey,
}: {
  cityKey: 'gurugram' | 'noida' | 'ghaziabad' | 'faridabad';
}) {
  const data = REGIONAL_CITY_PAGES[cityKey];

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Marriage Services Guidance in ${data.city}`,
    serviceType: 'Court Marriage & Marriage Registration Consultancy',
    provider: {'@type': 'Organization', name: SITE_CONFIG.brandName},
    areaServed: {'@type': 'City', name: data.city},
    description: data.seoDescription,
  };

  return (
    <>
      <SeoHead
        title={data.seoTitle}
        description={data.seoDescription}
        path={data.routePath}
        structuredData={structuredData}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Areas We Serve', path: ROUTES.home},
          {label: `Marriage Services in ${data.city}`},
        ]}
        kicker={data.stateLabel}
        title={data.headline}
        description={data.intro}
        whatsappService="Court Marriage & Legal Guidance"
        whatsappArea={data.city}
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
                {data.localContextHeading}
              </h2>
              {data.localContextParagraphs.map((para) => (
                <p key={para.slice(0, 24)} className="text-[15px] leading-relaxed text-[#5C534E]">
                  {para}
                </p>
              ))}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-5 flex items-start gap-3">
                <Info className="h-5 w-5 text-[#8C6A27] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#5C534E] leading-relaxed">
                  Mera Bandhan provides independent marriage consultancy and documentation guidance across {data.city} and Delhi NCR. We do not claim a physical branch office in {data.city} or government affiliation.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 space-y-5">
              <div>
                <h3 className="text-2xl font-semibold text-[#681C32]">Key Focus Areas</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#5C534E]">
                  {data.keyFocusPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-[#681C32]/10">
                <p className="text-xs font-medium text-[#8C6A27] mb-2">
                  Localities Covered in {data.city}
                </p>
                <p className="text-sm text-[#292929] leading-relaxed">
                  {data.areas.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.proceduralNotes.map((note, idx) => (
              <article key={note.title} className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 space-y-2.5">
                <span className="font-editorial text-2xl font-semibold text-[#C6A15B] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-2xl font-semibold text-[#681C32] leading-snug">{note.title}</h3>
                <p className="text-sm text-[#5C534E] leading-relaxed">{note.detail}</p>
              </article>
            ))}
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[#681C32]">
              Common Questions from {data.city} Couples
            </h2>
            <FaqAccordion items={data.faqs} />
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#681C32] border-t border-[#681C32]/12 pt-8">
            <Link to={ROUTES.courtMarriage} className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
              Court Marriage Guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={ROUTES.aryaSamaj} className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
              Arya Samaj Marriage <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={ROUTES.registration} className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
              Marriage Registration <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={ROUTES.documents} className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
              Documents Checklist <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <EnquiryForm
            defaultCity={data.city}
            heading={`Book a Free Consultation in ${data.city}`}
            subheading={`Share your preferred service and locality in ${data.city} for confidential procedural guidance.`}
          />
        </div>
      </section>
    </>
  );
}
