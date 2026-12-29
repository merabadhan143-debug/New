import {AlertCircle, CheckCircle2, FileCheck2, ShieldAlert} from 'lucide-react';
import {IMAGES} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {EnquiryForm} from '../components/EnquiryForm';

export function UrgentMarriagePage() {
  return (
    <>
      <SeoHead
        title="Urgent Marriage Documentation Assistance in Delhi NCR | Mera Bandhan"
        description="Honest, lawful documentation readiness support for time-sensitive marriage enquiries in Delhi NCR. No false promises, no fake documents, and full respect for statutory notice periods."
        path={ROUTES.urgent}
      />

      <PageHero
        breadcrumbs={[
          {label: 'Services', path: ROUTES.procedure},
          {label: 'Urgent Marriage Assistance'},
        ]}
        kicker="Lawful Readiness Support"
        title="Time-Sensitive Marriage Documentation Assistance"
        description="When couples face upcoming travel, visa deadlines, or relocation timelines, swift and accurate document preparation prevents avoidable procedural delays—always strictly within Indian law."
        image={IMAGES.registration}
        imageAlt="Neatly organized legal marriage documentation folders prepared carefully"
        whatsappService="Urgent Marriage Documentation Readiness"
      />

      <section className="py-16 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="rounded-xl bg-[#FDF6E8] border border-[#C6A15B]/60 p-7 sm:p-8 flex items-start gap-4">
            <ShieldAlert className="h-6 w-6 text-[#8C6A27] shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-[#681C32]">
                Our Strict Transparency Standard
              </h2>
              <p className="text-sm text-[#5C534E] leading-relaxed">
                Mera Bandhan never advertises or promises guaranteed same-day court marriage, bypassing of mandatory statutory waiting periods (such as the 30-day notice under the Special Marriage Act, 1954), fabricated affidavits, fake documents, or illegal shortcuts. Anyone making such claims puts your legal standing and future visa/passport applications at serious risk.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#681C32]">
                <FileCheck2 className="h-5 w-5" />
                <h3 className="text-2xl font-semibold">What We Can Responsibly Help With</h3>
              </div>
              <ul className="space-y-3 text-sm text-[#5C534E]">
                {[
                  'Priority review of your age, identity, address, and marital status documents so errors are caught before submission.',
                  'Explaining realistic timelines under the Special Marriage Act vs. registration of an eligible solemnized marriage.',
                  'Highlighting name-spelling or date-of-birth mismatches early before visa/passport filings.',
                  'Helping you understand witness eligibility and required original documents.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1B6B44] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#991B1B]">
                <AlertCircle className="h-5 w-5" />
                <h3 className="text-2xl font-semibold text-[#292929]">What We Never Promise</h3>
              </div>
              <ul className="space-y-3 text-sm text-[#5C534E]">
                {[
                  'Guaranteed same-day court marriage under the Special Marriage Act.',
                  'Waiving or skipping statutory waiting periods or authority verification.',
                  'Guaranteed marriage certificate issuance dates—only competent authorities decide timelines.',
                  'Creation or acceptance of unverified, altered, or fraudulent documents.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-[#991B1B] shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <EnquiryForm
            defaultService="Other Legal Marriage Assistance"
            heading="Request Priority Documentation Review"
            subheading="Share your timeline and city so we can honestly advise what lawful procedures fit your schedule."
          />
        </div>
      </section>
    </>
  );
}
