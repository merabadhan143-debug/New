import {AlertCircle} from 'lucide-react';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {DocumentsChecklist} from '../components/DocumentsChecklist';
import {EnquiryForm} from '../components/EnquiryForm';

export function DocumentsRequiredPage() {
  return (
    <>
      <SeoHead
        title="Documents Required for Court Marriage in Delhi NCR | Mera Bandhan"
        description="Interactive printable checklist of documents required for court marriage, Arya Samaj marriage, and marriage registration in Delhi NCR for bride, groom, and witnesses."
        path={ROUTES.documents}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Guides', path: ROUTES.procedure},
          {label: 'Documents Required'},
        ]}
        kicker="Interactive & Printable Checklist"
        title="Documents Required for Court Marriage & Registration"
        description="Use this checklist to prepare and review documents for the bride, groom, and witnesses before scheduling your consultation or submitting an application."
        whatsappService="Document Verification Guidance"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <DocumentsChecklist />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-3">
              <h2 className="text-2xl font-semibold text-[#681C32]">Special Cases to Check Early</h2>
              <ul className="space-y-2.5 text-sm text-[#5C534E] list-disc pl-5 leading-relaxed">
                <li><strong>Previously Divorced:</strong> Certified copy of the final divorce decree from a competent court (ensuring appeal period considerations where applicable).</li>
                <li><strong>Widowed:</strong> Official death certificate of the previous spouse.</li>
                <li><strong>Name Discrepancies:</strong> Check that names, parent names, and dates of birth match across Class 10 certificate, Aadhaar, PAN, and passport.</li>
                <li><strong>Foreign Nationals / NRIs:</strong> Additional documents such as passport, visa/OCI status, and single-status/no-objection certificate may be required depending on authority rules.</li>
              </ul>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-3">
              <div className="flex items-center gap-2 text-[#8C6A27]">
                <AlertCircle className="h-5 w-5" />
                <h2 className="text-2xl font-semibold text-[#681C32]">Why Requirements Vary</h2>
              </div>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Marriage procedures in India are governed by multiple statutes (including the Special Marriage Act, 1954 and personal-law frameworks such as the Hindu Marriage Act, 1955) and state-level registration rules across Delhi NCT, Haryana, and Uttar Pradesh.
              </p>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Always verify final document acceptability with the competent Marriage Officer or Registrar before your appointment date, and carry original documents alongside self-attested copies.
              </p>
            </div>
          </div>

          <EnquiryForm
            heading="Need Help Reviewing Your Document List?"
            subheading="Let us know your city and marriage type—we will clarify what typically applies to your profile."
          />
        </div>
      </section>
    </>
  );
}
