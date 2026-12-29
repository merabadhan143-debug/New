import {ArrowRight} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

const STEPS = [
  {num: '01', title: 'Initial Consultation', detail: 'Discuss eligibility, religions/personal laws, residences, and timelines confidentially.'},
  {num: '02', title: 'Eligibility Verification', detail: 'Confirm legal age (21+ groom, 18+ bride), marital status, free consent, and district residency.'},
  {num: '03', title: 'Document Preparation', detail: 'Compile age, identity, address proofs, photographs, marital declarations, and witness ID records.'},
  {num: '04', title: 'Application & Legal Formalities', detail: 'Submit the Notice of Intended Marriage to the competent Marriage Officer having jurisdiction.'},
  {num: '05', title: 'Statutory Notice & Waiting Period', detail: 'Observe the mandatory 30-day notice period during which lawful objections (if any) are considered under the Act.'},
  {num: '06', title: 'Marriage Solemnization & Registration', detail: 'Both parties and three adult witnesses appear before the Marriage Officer to execute declarations and solemnize the marriage.'},
  {num: '07', title: 'Marriage Certificate Issuance', detail: 'Upon completion of lawful solemnization and record entry, the competent authority issues the official marriage certificate.'},
];

export function CourtMarriageProcedurePage() {
  return (
    <>
      <SeoHead
        title="Court Marriage Procedure – 7-Step Legal Guide | Mera Bandhan"
        description="Detailed 7-step court marriage procedure under the Special Marriage Act, 1954 compared clearly against registration of an already solemnized marriage."
        path={ROUTES.procedure}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Guides', path: ROUTES.courtMarriage},
          {label: 'Court Marriage Procedure'},
        ]}
        kicker="Step-by-Step Comparison"
        title="Court Marriage Procedure vs. Marriage Registration"
        description="Understand each statutory stage under the Special Marriage Act, 1954—and how it differs from registering a marriage that has already been solemnized."
        whatsappService="Court Marriage Procedure Guidance"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* 7 Step Timeline */}
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
              The 7 Steps of Special Marriage Act Court Marriage
            </h2>
            <div className="divide-y divide-[#681C32]/12 border-t border-b border-[#681C32]/12 bg-[#FFFFFF] rounded-xl px-6 sm:px-8">
              {STEPS.map((s) => (
                <div key={s.num} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start">
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-editorial text-3xl font-semibold text-[#C6A15B] tabular-nums shrink-0">
                      {s.num}
                    </span>
                    <h3 className="text-2xl font-semibold text-[#681C32]">{s.title}</h3>
                  </div>
                  <p className="md:col-span-8 text-[15px] leading-relaxed text-[#5C534E] md:pt-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#681C32]">
              Side-by-Side Comparison
            </h2>
            <div className="overflow-x-auto rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#681C32] text-[#FFF9F0]">
                  <tr>
                    <th className="py-4 px-5 font-medium">Aspect</th>
                    <th className="py-4 px-5 font-medium">Special Marriage Act, 1954 (Civil Court Marriage)</th>
                    <th className="py-4 px-5 font-medium">Registration of Existing Marriage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#681C32]/10 text-[#5C534E]">
                  <tr>
                    <td className="py-4 px-5 font-medium text-[#292929]">Purpose</td>
                    <td className="py-4 px-5">Solemnizes and registers a new civil marriage directly before a Marriage Officer.</td>
                    <td className="py-4 px-5">Officially registers a marriage already solemnized via traditional or Arya Samaj ceremony.</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-medium text-[#292929]">Religion Eligibility</td>
                    <td className="py-4 px-5">Open to any religion, inter-religion, and inter-caste eligible adult couples.</td>
                    <td className="py-4 px-5">Follows the personal law under which the existing wedding was solemnized.</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-medium text-[#292929]">Statutory Notice</td>
                    <td className="py-4 px-5">Mandatory 30-day Notice of Intended Marriage prior to solemnization.</td>
                    <td className="py-4 px-5">No 30-day pre-wedding notice; subject to Registrar verification and proof of ceremony.</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-medium text-[#292929]">Witnesses</td>
                    <td className="py-4 px-5 tabular-nums">3 adult witnesses with valid ID proof.</td>
                    <td className="py-4 px-5 tabular-nums">Typically 2 adult witnesses (as prescribed by state registration rules).</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-medium text-[#292929]">Ceremony Proof</td>
                    <td className="py-4 px-5">Not required beforehand; marriage is solemnized at the office.</td>
                    <td className="py-4 px-5">Wedding photographs, invitation card, and/or priest/temple certificate required.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap gap-5 text-sm font-medium text-[#681C32]">
              <Link to={ROUTES.courtMarriage} className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                Court Marriage Details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to={ROUTES.registration} className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                Marriage Registration Guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <EnquiryForm
            defaultService="Court Marriage"
            heading="Not Sure Which Procedure Applies to You?"
            subheading="Tell us your background and location—we will explain your lawful options clearly."
          />
        </div>
      </section>
    </>
  );
}
