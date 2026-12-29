import {ArrowRight, CheckCircle2} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {DELHI_HUB_PAGES, type DelhiHubPageData} from '../data/locationsData';
import {ROUTES} from '../data/routes';
import {SITE_CONFIG} from '../config/siteConfig';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

export function DelhiHubPage({hub}: {hub: DelhiHubPageData}) {
  const otherHubs = DELHI_HUB_PAGES.filter((h) => h.slug !== hub.slug).slice(0, 5);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Court Marriage & Registration Guidance in ${hub.name}`,
    provider: {'@type': 'Organization', name: SITE_CONFIG.brandName},
    areaServed: `${hub.name}, Delhi`,
    description: hub.summary,
  };

  return (
    <>
      <SeoHead
        title={`Court Marriage Guidance in ${hub.name}, Delhi | Mera Bandhan`}
        description={hub.summary}
        path={`/locations/${hub.slug}`}
        structuredData={structuredData}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Delhi', path: ROUTES.home},
          {label: hub.name},
        ]}
        kicker={`${hub.zone} · Delhi NCR`}
        title={hub.headline}
        description={hub.summary}
        whatsappService="Court Marriage & Legal Guidance"
        whatsappArea={`${hub.name}, Delhi`}
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl font-semibold text-[#681C32]">
                Local Guidance for Couples Around {hub.name}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5C534E]">{hub.localAngle}</p>
              <p className="text-xs text-[#5C534E] leading-relaxed">
                Note: Mera Bandhan serves {hub.name} through private remote and scheduled consultations. We do not claim a physical branch office at {hub.name}.
              </p>
              <div className="pt-3">
                <p className="text-xs font-medium text-[#8C6A27] mb-2">Nearby Areas Served</p>
                <p className="text-sm text-[#292929]">{hub.nearbyAreas.join(' · ')}</p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#681C32]">How We Assist</h3>
              <ul className="space-y-3 text-sm text-[#5C534E]">
                {hub.guidancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#681C32] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#681C32]/10 flex flex-wrap gap-4 text-xs font-medium text-[#681C32]">
                <Link to={ROUTES.courtMarriage} className="inline-flex items-center gap-1 hover:underline">
                  Court Marriage <ArrowRight className="h-3 w-3" />
                </Link>
                <Link to={ROUTES.aryaSamaj} className="inline-flex items-center gap-1 hover:underline">
                  Arya Samaj <ArrowRight className="h-3 w-3" />
                </Link>
                <Link to={ROUTES.documents} className="inline-flex items-center gap-1 hover:underline">
                  Documents <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-[#8C6A27]">Other Delhi Areas</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#681C32]">
              {otherHubs.map((item) => (
                <Link key={item.slug} to={`/locations/${item.slug}`} className="hover:underline underline-offset-4">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <EnquiryForm
            defaultCity={`${hub.name}, Delhi`}
            heading={`Request Consultation for ${hub.name}`}
            subheading="Reach out privately for eligibility clarity, document checklists, and registration guidance."
          />
        </div>
      </section>
    </>
  );
}
