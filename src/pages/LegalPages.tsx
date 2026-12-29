import {SITE_CONFIG} from '../config/siteConfig';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';

function LegalArticle({sections}: {sections: Array<{heading: string; paragraphs: string[]}>}) {
  return (
    <section className="py-14 sm:py-20 bg-[#FFF9F0]">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-7 sm:p-10 space-y-8">
          {sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#681C32]">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-[#5C534E]">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Mera Bandhan"
        description="Read how Mera Bandhan collects, protects, and maintains strict confidentiality of customer enquiries and personal information."
        path={ROUTES.privacy}
      />
      <PageHero
        breadcrumbs={[{label: 'Privacy Policy'}]}
        kicker="Confidentiality Commitment"
        title="Privacy Policy"
        description="Your trust and personal privacy are fundamental to Mera Bandhan. This policy describes how enquiry details are collected, stored, and protected."
        showActions={false}
      />
      <LegalArticle
        sections={[
          {
            heading: 'Information We Collect',
            paragraphs: [
              'When you submit a consultation enquiry form, we collect only the details you choose to provide: full name, phone or WhatsApp number, optional email address, service of interest, current city or locality, preferred consultation date, and brief enquiry message.',
              'We advise visitors not to submit sensitive government identification numbers (such as full Aadhaar, PAN, or passport copies) directly inside the general website enquiry message box.',
            ],
          },
          {
            heading: 'How Your Information Is Used',
            paragraphs: [
              'Submitted information is used solely to contact you regarding your requested marriage consultancy enquiry, clarify eligibility questions, and share relevant documentation guidance.',
              'Mera Bandhan does not sell, rent, publish, or publicly expose customer enquiry records.',
            ],
          },
          {
            heading: 'Security & Restricted Access',
            paragraphs: [
              'Enquiries submitted through our website are validated server-side and stored in restricted backend storage accessible only through an authenticated consultant portal. Public website visitors can never view other customers’ enquiries.',
            ],
          },
          {
            heading: 'Contact for Privacy Requests',
            paragraphs: [
              `To request correction or deletion of your enquiry details, please contact us at ${SITE_CONFIG.email}.`,
            ],
          },
        ]}
      />
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions | Mera Bandhan"
        description="Review the terms governing your use of the Mera Bandhan website and marriage consultancy services across Delhi NCR."
        path={ROUTES.terms}
      />
      <PageHero
        breadcrumbs={[{label: 'Terms and Conditions'}]}
        kicker="Website Terms"
        title="Terms and Conditions"
        description="These terms govern your access to and use of Mera Bandhan’s website, informational guides, and consultation enquiry channels."
        showActions={false}
      />
      <LegalArticle
        sections={[
          {
            heading: 'Nature of Services',
            paragraphs: [
              'Mera Bandhan provides private marriage consultancy, documentation readiness assistance, and general procedural guidance for couples in Delhi NCR. Using this website or submitting an enquiry does not establish a lawyer-client relationship or constitute official legal representation.',
            ],
          },
          {
            heading: 'Lawful Use & Authentic Documents',
            paragraphs: [
              'All users agree to provide truthful, accurate information and genuine documents in connection with any marriage procedure. Mera Bandhan does not support fabricated documents, underage marriage, coerced unions, or attempts to circumvent statutory notice periods.',
            ],
          },
          {
            heading: 'No Guarantee of Timelines or Outcomes',
            paragraphs: [
              'Solemnization, registration, verification, and issuance of official marriage certificates are solely determined by competent government authorities under applicable Indian law. Processing times, appointments, and outcomes cannot be guaranteed by Mera Bandhan.',
            ],
          },
          {
            heading: 'Updates to Informational Content',
            paragraphs: [
              'While we strive to keep our guides accurate and current, statutory procedures and district-level documentation rules may change. Visitors should confirm final requirements with the competent authority before filing.',
            ],
          },
        ]}
      />
    </>
  );
}

export function LegalDisclaimerPage() {
  return (
    <>
      <SeoHead
        title="Legal Disclaimer | Mera Bandhan"
        description="Important legal disclaimer regarding Mera Bandhan's independent marriage consultancy role and statutory Indian marriage procedures."
        path={ROUTES.disclaimer}
      />
      <PageHero
        breadcrumbs={[{label: 'Legal Disclaimer'}]}
        kicker="Trust & Transparency"
        title="Legal Disclaimer"
        description="Clear disclosure of our independent consultancy role and how Indian marriage solemnization and registration authorities operate."
        showActions={false}
      />
      <LegalArticle
        sections={[
          {
            heading: 'Official Role Disclosure',
            paragraphs: [SITE_CONFIG.legalDisclaimer],
          },
          {
            heading: 'General Information Only',
            paragraphs: [
              'All articles, timelines, document checklists, location pages, and FAQs published on this website are provided solely for general informational awareness. They do not constitute formal legal advice tailored to your individual circumstances.',
            ],
          },
          {
            heading: 'Arya Samaj & Personal-Law Notice',
            paragraphs: [
              'Eligibility for Arya Samaj ceremonies is governed by applicable personal-law conditions. Not all inter-religious marriages can automatically proceed under Arya Samaj procedures, and a temple ceremony certificate is distinct from a government-issued marriage registration certificate.',
            ],
          },
          {
            heading: 'Location & Office Transparency',
            paragraphs: [
              'Location pages covering Delhi localities, Gurugram, Noida, Ghaziabad, and Faridabad describe areas served through confidential consultancy and scheduled appointments. Mera Bandhan does not claim a physical branch office in any listed locality unless explicitly confirmed in writing.',
            ],
          },
        ]}
      />
    </>
  );
}
