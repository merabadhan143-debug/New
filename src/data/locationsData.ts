import {ROUTES} from './routes';

export interface RegionalCityPageData {
  slug: string;
  routePath: string;
  city: string;
  stateLabel: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  proceduralNotes: Array<{title: string; detail: string}>;
  areas: string[];
  keyFocusPoints: string[];
  faqs: Array<{question: string; answer: string}>;
}

export const REGIONAL_CITY_PAGES: Record<'gurugram' | 'noida' | 'ghaziabad' | 'faridabad', RegionalCityPageData> = {
  gurugram: {
    slug: 'gurugram',
    routePath: ROUTES.gurugram,
    city: 'Gurugram',
    stateLabel: 'Haryana · Delhi NCR',
    seoTitle: 'Court Marriage & Arya Samaj Guidance in Gurugram | Mera Bandhan',
    seoDescription:
      'Confidential court marriage, Arya Samaj marriage, and marriage registration guidance for couples in Gurugram, DLF Phases, Golf Course Road, Sohna Road, and Sectors 14–67.',
    headline: 'Marriage Consultancy & Legal Guidance for Couples in Gurugram',
    intro:
      'Serving working professionals and families across Gurugram with structured documentation preparation, Special Marriage Act awareness, and Arya Samaj marriage guidance tailored to Haryana and Delhi NCR residency circumstances.',
    localContextHeading: 'Navigating Marriage Procedures in Gurugram',
    localContextParagraphs: [
      'Many couples residing in Gurugram have relocated for corporate careers from other Indian states, making residential proof verification a frequent first question. Whether one partner holds permanent address proof in Haryana or Delhi, or both partners reside in leased apartments along Sohna Road, Golf Course Road, or DLF Phases, understanding which Marriage Officer holds jurisdiction prevents unnecessary delays.',
      'Mera Bandhan provides remote and scheduled private consultations for Gurugram couples so that age proofs, identity documents, rental agreements or employer records, and witness eligibility can be reviewed thoroughly before filing any notice or ceremony booking. We do not claim a physical branch office in Gurugram; assistance is coordinated through confidential consultancy and scheduled appointments.',
    ],
    proceduralNotes: [
      {
        title: 'Jurisdiction & Residence Verification',
        detail:
          'Under the Special Marriage Act, 1954, at least one partner generally needs to demonstrate 30 days of residence within the territorial jurisdiction of the Marriage Officer before submitting the Notice of Intended Marriage.',
      },
      {
        title: 'Existing Ceremony Registration (Haryana)',
        detail:
          'Couples who married in Gurugram or elsewhere and now live in Sectors 14, 29, 45, 56, 57, 65, or 67 receive guidance on gathering ceremony photographs, invitation proof, and affidavits required for formal registration.',
      },
      {
        title: 'Delhi vs. Gurugram Procedural Clarity',
        detail:
          'If one partner resides in South Delhi or Dwarka while the other works in Cyber City or Golf Course Extension Road, we help you compare applicable jurisdictional documentation calmly and accurately.',
      },
    ],
    areas: [
      'DLF Phase 1',
      'DLF Phase 2',
      'DLF Phase 3',
      'Golf Course Road',
      'Golf Course Extension Road',
      'Sohna Road',
      'Sector 14',
      'Sector 29',
      'Sector 45',
      'Sector 56',
      'Sector 57',
      'Sector 65',
      'Sector 67',
    ],
    keyFocusPoints: [
      'Special Marriage Act, 1954 notice & documentation walkthrough for inter-state and inter-religion couples',
      'Arya Samaj marriage eligibility review and post-ceremony registration awareness',
      'Checklist preparation for passport/visa-ready official marriage registration applications',
      'Privacy-conscious coordination suited to busy corporate schedules',
    ],
    faqs: [
      {
        question: 'Can corporate tenants living on rent in DLF Phase 1–3 or Sohna Road apply for court marriage?',
        answer:
          'Tenant couples are advised to check what residence proofs the concerned Marriage Officer accepts (such as a registered rent agreement, utility bill, Aadhaar with current address, or employer certificate where permitted). Verification rules depend strictly on the district authority handling the notice.',
      },
      {
        question: 'If one partner works in Gurugram and the other lives in Delhi, where should we apply?',
        answer:
          'Under the Special Marriage Act, 1954, the Notice of Intended Marriage may generally be filed with the Marriage Officer of the district where either partner has resided for at least 30 days prior to the notice date.',
      },
    ],
  },
  noida: {
    slug: 'noida',
    routePath: ROUTES.noida,
    city: 'Noida',
    stateLabel: 'Uttar Pradesh · Delhi NCR',
    seoTitle: 'Court Marriage & Registration Guidance in Noida | Mera Bandhan',
    seoDescription:
      'Step-by-step court marriage, Arya Samaj guidance, and marriage registration documentation support for couples across Noida Sectors 18–104, Greater Noida, and Noida Extension.',
    headline: 'Thoughtful Marriage Documentation Support Across Noida & Greater Noida',
    intro:
      'Helping couples across Noida, Central Noida, Expressway sectors, Greater Noida, and Greater Noida West understand applicable Indian marriage laws, prepare accurate paperwork, and proceed with clarity.',
    localContextHeading: 'Understanding UP & Delhi NCR Requirements from Noida',
    localContextParagraphs: [
      'Noida brings together families and young professionals across Gautam Buddha Nagar—from established neighborhoods like Sector 18 and Sector 50 to rapidly growing communities across Sectors 75, 76, 78, 104, Greater Noida, and Greater Noida West. Because Noida falls under Uttar Pradesh marriage registration rules while bordering East and South Delhi, procedural forms and affidavit requirements differ from Delhi NCT.',
      'Our role is to help you review eligibility conditions honestly, distinguish between Arya Samaj ceremony documentation and statutory government registration, and assemble clear document sets for both partners and witnesses. Mera Bandhan operates as a private consultancy and does not claim a physical office in Noida.',
    ],
    proceduralNotes: [
      {
        title: 'Special Marriage Act Notice Steps',
        detail:
          'Couples seeking inter-religion or secular civil marriage in Gautam Buddha Nagar receive clear guidance on the mandatory 30-day statutory notice, witness readiness, and online/in-person verification expectations.',
      },
      {
        title: 'Registration After Traditional or Arya Samaj Weddings',
        detail:
          'If your wedding has already been solemnized, we help organize the ceremony evidence, date-of-birth records, and ID documents typically requested for registration under Uttar Pradesh rules.',
      },
      {
        title: 'Documentation Readiness for Visa & Passport Updates',
        detail:
          'Couples preparing for international relocation or spouse visa filings benefit from verifying name consistency across Aadhaar, PAN, passport, and academic certificates before submitting marriage applications.',
      },
    ],
    areas: [
      'Sector 18',
      'Sector 50',
      'Sector 62',
      'Sector 75',
      'Sector 76',
      'Sector 78',
      'Sector 104',
      'Greater Noida',
      'Greater Noida West',
    ],
    keyFocusPoints: [
      'Clear comparison between UP registration rules and Delhi jurisdiction options where eligible',
      'Name-mismatch and spelling-verification review across key government IDs',
      'Honest eligibility review for inter-caste and inter-religion couples',
      'Structured support for witnesses and statutory declarations',
    ],
    faqs: [
      {
        question: 'Is a marriage certificate issued by an Arya Samaj temple sufficient for a passport in Noida?',
        answer:
          'Usually no. Passport offices, embassies, and government agencies generally require an official marriage registration certificate issued by the competent Registrar of Marriages rather than only a temple ceremony certificate.',
      },
      {
        question: 'Do Noida residents need to visit Delhi for court marriage?',
        answer:
          'No—not if one or both partners meet the residency requirement under Uttar Pradesh jurisdiction (Gautam Buddha Nagar). Filing in Delhi is only possible when at least one partner satisfies Delhi jurisdictional residence requirements.',
      },
    ],
  },
  ghaziabad: {
    slug: 'ghaziabad',
    routePath: ROUTES.ghaziabad,
    city: 'Ghaziabad',
    stateLabel: 'Uttar Pradesh · Delhi NCR',
    seoTitle: 'Court Marriage & Marriage Registration in Ghaziabad | Mera Bandhan',
    seoDescription:
      'Guidance for court marriage, Arya Samaj marriage ceremonies, and marriage registration documentation for couples in Indirapuram, Vaishali, Vasundhara, Raj Nagar, and Crossings Republik.',
    headline: 'Trusted Marriage Consultancy Guidance for Couples in Ghaziabad',
    intro:
      'Assisting couples across Indirapuram, Vaishali, Vasundhara, Raj Nagar, and Crossings Republik with dignified, privacy-respecting guidance on legal marriage eligibility, documentation, and registration procedures.',
    localContextHeading: 'Practical Support for Ghaziabad Families & Couples',
    localContextParagraphs: [
      'Couples living across Ghaziabad frequently seek straightforward answers on two fronts: understanding the difference between an Arya Samaj ceremony and a civil court marriage, and checking whether their existing ID and address proofs match the requirements of the relevant Registrar of Marriages.',
      'Mera Bandhan walks you through the exact legal framework that applies to your situation—never promising shortcuts, guaranteed timelines, or bypasses of statutory notice periods. Assistance is provided through confidential consultation without claiming a physical office inside Ghaziabad.',
    ],
    proceduralNotes: [
      {
        title: 'Address & Name Consistency Checks',
        detail:
          'Small spelling differences between school certificates, Aadhaar cards, and passports are a common reason applications stall. We flag these discrepancies early so you know what supporting affidavits may be needed.',
      },
      {
        title: 'Inter-Caste & Inter-Religion Law Clarity',
        detail:
          'We explain when the Hindu Marriage Act framework applies, when the Special Marriage Act, 1954 is the appropriate route, and what notice timelines are legally mandatory in Uttar Pradesh.',
      },
      {
        title: 'Witness Preparation',
        detail:
          'Guidance on who can act as an eligible adult witness and which ID and residence proofs witnesses should bring on the date of solemnization or registration.',
      },
    ],
    areas: ['Indirapuram', 'Vaishali', 'Vasundhara', 'Raj Nagar', 'Crossings Republik'],
    keyFocusPoints: [
      'End-to-end documentation checklist review for bride, groom, and witnesses',
      'Accurate explanation of Arya Samaj eligibility and follow-up government registration',
      'Transparent guidance for remarriage cases requiring divorce decree or death certificate',
      'Discreet communication via WhatsApp, phone, or private consultation booking',
    ],
    faqs: [
      {
        question: 'Can couples from Indirapuram or Vaishali register an existing wedding?',
        answer:
          'Yes. If your marriage has already been solemnized, you can apply for registration with the competent Registrar of Marriages having jurisdiction over either spouse’s residence or the place of marriage, subject to supporting proof and verification.',
      },
      {
        question: 'Are statutory notice periods waived in urgent cases in Ghaziabad?',
        answer:
          'Under the Special Marriage Act, 1954, the 30-day statutory notice period is prescribed by law. We do not advertise or promise exemptions from statutory waiting periods.',
      },
    ],
  },
  faridabad: {
    slug: 'faridabad',
    routePath: ROUTES.faridabad,
    city: 'Faridabad',
    stateLabel: 'Haryana · Delhi NCR',
    seoTitle: 'Court Marriage & Arya Samaj Guidance in Faridabad | Mera Bandhan',
    seoDescription:
      'Legal marriage consultancy, court marriage guidance, Arya Samaj marriage assistance, and registration documentation help for couples in Faridabad Sectors 15, 16, 21, 28, 37, and Neharpar.',
    headline: 'Clear, Confidential Marriage Guidance Across Faridabad',
    intro:
      'Supporting couples in Faridabad—from Sector 15 and Sector 16 to Neharpar (Greater Faridabad)—with honest legal awareness, organized documentation support, and compassionate consultation.',
    localContextHeading: 'Marriage Documentation & Legal Awareness in Faridabad',
    localContextParagraphs: [
      'Whether you are a couple planning a dignified civil ceremony under the Special Marriage Act, preparing for an eligible Arya Samaj marriage, or seeking to officially register a marriage conducted earlier, having accurate documentation from day one removes stress from an important milestone.',
      'Mera Bandhan helps Faridabad residents map out which statutory procedure fits their religion, personal law, and residence proof profile—while keeping every conversation private. We operate as an independent marriage consultancy across Delhi NCR and do not claim a physical branch office in Faridabad.',
    ],
    proceduralNotes: [
      {
        title: 'Eligibility Review Before Filing',
        detail:
          'We verify age criteria (21+ groom, 18+ bride), marital status documentation, and relationship eligibility before you commit to notice submission or ceremony scheduling.',
      },
      {
        title: 'Haryana Marriage Registration Guidance',
        detail:
          'Guidance on gathering ceremony proof, photographs, witness records, and affidavits commonly required by competent authorities serving Faridabad and surrounding areas.',
      },
      {
        title: 'Couples with Cross-NCR Residences',
        detail:
          'For couples where one family resides in Faridabad (such as Sectors 28 or 37) and the other in South Delhi, we explain the jurisdictional options available under Indian law.',
      },
    ],
    areas: ['Sector 15', 'Sector 16', 'Sector 21', 'Sector 28', 'Sector 37', 'Neharpar'],
    keyFocusPoints: [
      'Structured pre-consultation checklists to reduce repeat authority visits',
      'Calm, unbiased legal overview for inter-caste and inter-faith couples',
      'Clear explanation of why private consultancies cannot issue government certificates',
      'Responsive WhatsApp and consultation-form enquiry support',
    ],
    faqs: [
      {
        question: 'What proof of age is usually accepted for marriage procedures in Faridabad?',
        answer:
          'Commonly accepted documents include a Class 10 (matriculation) certificate, birth certificate issued by a municipal authority, or a valid Indian passport. Specific verification depends on the registering authority.',
      },
      {
        question: 'Does Mera Bandhan have a government-authorized office in Faridabad?',
        answer:
          'No. Mera Bandhan is a private marriage consultancy providing documentation assistance and procedural guidance across Delhi NCR. Marriage registration and certificate issuance are performed exclusively by competent government authorities.',
      },
    ],
  },
};

export interface DelhiHubPageData {
  slug: string;
  name: string;
  zone: string;
  headline: string;
  summary: string;
  localAngle: string;
  nearbyAreas: string[];
  guidancePoints: string[];
}

export const DELHI_HUB_PAGES: DelhiHubPageData[] = [
  {
    slug: 'south-delhi',
    name: 'South Delhi',
    zone: 'South & South-East Delhi',
    headline: 'Court Marriage & Registration Guidance for South Delhi Couples',
    summary:
      'Confidential consultancy supporting couples across South Delhi with Special Marriage Act documentation, Arya Samaj ceremony eligibility checks, and official marriage registration guidance.',
    localAngle:
      'South Delhi couples frequently juggle busy professional schedules alongside multi-state address proofs. We help verify whether your current residence documents align with the concerned Marriage Officer’s jurisdiction before filing any statutory notice.',
    nearbyAreas: ['Lajpat Nagar', 'Saket', 'Vasant Kunj', 'Hauz Khas', 'Greater Kailash', 'Malviya Nagar'],
    guidancePoints: [
      'Review of age, identity, and Delhi residence proofs prior to notice submission',
      'Accurate comparison between civil marriage and personal-law ceremony registration',
      'Discreet guidance for inter-caste and inter-religion adult couples',
    ],
  },
  {
    slug: 'lajpat-nagar',
    name: 'Lajpat Nagar',
    zone: 'South-East Delhi',
    headline: 'Marriage Consultancy & Documentation Support in Lajpat Nagar',
    summary:
      'Helping couples and families near Lajpat Nagar navigate Arya Samaj marriage eligibility, court marriage documentation checklists, and post-wedding marriage registration procedures.',
    localAngle:
      'For couples residing around Lajpat Nagar, Amar Colony, and Defence Colony who have already held family ceremonies—or are planning a quiet legal union—we organize supporting wedding proof, priest declarations, and witness requirements systematically.',
    nearbyAreas: ['Amar Colony', 'South Extension', 'Defence Colony', 'Jangpura', 'South Delhi'],
    guidancePoints: [
      'Assistance preparing registration dossiers for previously solemnized weddings',
      'Clear checklist for bride, groom, and witness identity documents',
      'Guidance regarding applicable statutory notice timelines under the Special Marriage Act',
    ],
  },
  {
    slug: 'rohini',
    name: 'Rohini',
    zone: 'North-West Delhi',
    headline: 'Court Marriage & Arya Samaj Guidance in Rohini',
    summary:
      'Step-by-step legal awareness and documentation readiness for couples in Rohini looking for court marriage procedures, Arya Samaj guidance, or marriage certificate registration.',
    localAngle:
      'Couples across Rohini sectors often enquire about remarriage documentation (divorce decrees or death certificates) as well as inter-caste marriage procedures. We review every required document privately and clearly before you take the next step.',
    nearbyAreas: ['Pitampura', 'Shalimar Bagh', 'Model Town', 'Prashant Vihar', 'Burari'],
    guidancePoints: [
      'Document review for first-time marriages and legally eligible remarriages',
      'Accurate distinction between Arya Samaj ceremony certificates and government registration',
      'Structured guidance on witness participation and verification steps',
    ],
  },
  {
    slug: 'dwarka',
    name: 'Dwarka',
    zone: 'South-West Delhi',
    headline: 'Marriage Registration & Court Marriage Support in Dwarka',
    summary:
      'Reliable consultancy assistance for couples living across Dwarka sectors who need clarity on Indian marriage laws, Special Marriage Act notices, and registration paperwork.',
    localAngle:
      'Because many Dwarka residents are aviation, defence, or multinational professionals preparing for spouse visas or overseas relocations, we place strong emphasis on name-spelling consistency across passports, academic records, and marriage applications.',
    nearbyAreas: ['Janakpuri', 'Uttam Nagar', 'Palam', 'Vasant Kunj', 'Gurugram Border'],
    guidancePoints: [
      'Cross-verification of spelling consistency across passport, PAN, and Aadhaar',
      'Clear guidance for couples relocating abroad who need official registration certificates',
      'Transparent overview of lawful timelines with zero false shortcut claims',
    ],
  },
  {
    slug: 'janakpuri',
    name: 'Janakpuri',
    zone: 'West Delhi',
    headline: 'Legal Marriage Guidance & Documentation in Janakpuri',
    summary:
      'Compassionate, privacy-first marriage consultancy for couples near Janakpuri seeking court marriage guidance, Arya Samaj marriage information, and registration support.',
    localAngle:
      'Families and couples around Janakpuri and West Delhi often ask whether an existing traditional wedding conducted years ago can still be officially registered. We walk you through the supporting affidavits and proof needed for delayed registration.',
    nearbyAreas: ['Rajouri Garden', 'Uttam Nagar', 'Dwarka', 'Vikaspuri', 'Tilak Nagar'],
    guidancePoints: [
      'Delayed marriage registration documentation checklists for existing marriages',
      'Unbiased explanation of adult legal rights for consenting inter-caste couples',
      'Step-by-step preparation before visiting the competent authority',
    ],
  },
  {
    slug: 'karol-bagh',
    name: 'Karol Bagh',
    zone: 'Central Delhi',
    headline: 'Court Marriage & Arya Samaj Assistance for Karol Bagh',
    summary:
      'Clear procedural consultancy for couples around Karol Bagh looking to understand Special Marriage Act court marriages, Arya Samaj requirements, and marriage certificate applications.',
    localAngle:
      'Positioned centrally in Delhi, Karol Bagh residents frequently include inter-state couples where one partner holds documents from outside Delhi. We clarify the 30-day residence requirement honestly so there are no surprises during notice filing.',
    nearbyAreas: ['Connaught Place', 'Rajendra Place', 'Patel Nagar', 'Model Town'],
    guidancePoints: [
      'Residency eligibility explanation for couples from different Indian states',
      'Verification of acceptable age proofs including school certificates and passports',
      'Privacy-conscious consultation scheduling over phone or WhatsApp',
    ],
  },
  {
    slug: 'saket',
    name: 'Saket',
    zone: 'South Delhi',
    headline: 'Court Marriage & Registration Consultancy for Saket',
    summary:
      'Professional guidance on legal marriage eligibility, document preparation, and Special Marriage Act procedures for couples residing in Saket and adjoining South Delhi neighborhoods.',
    localAngle:
      'Couples near Saket seeking secular civil marriages under the Special Marriage Act appreciate clear explanations of the statutory notice period, witness duties, and official certificate issuance without legal jargon.',
    nearbyAreas: ['Malviya Nagar', 'South Delhi', 'Vasant Kunj', 'Lajpat Nagar', 'Mehrauli'],
    guidancePoints: [
      'Plain-language walkthrough of the 7-step Special Marriage Act procedure',
      'Clear advice on witness documentation and appearance requirements',
      'Ethical guidance adhering strictly to applicable Indian statutes',
    ],
  },
  {
    slug: 'laxmi-nagar',
    name: 'Laxmi Nagar',
    zone: 'East Delhi',
    headline: 'Marriage Consultancy & Registration Support in Laxmi Nagar',
    summary:
      'Structured assistance for couples in Laxmi Nagar, Preet Vihar, and East Delhi navigating Arya Samaj ceremonies, court marriages, and official marriage registration documentation.',
    localAngle:
      'Living right along the Delhi–Noida–Ghaziabad corridor, many Laxmi Nagar couples hold mixed NCR address proofs. We help organize your eligibility facts clearly so you understand which jurisdiction applies to your marriage application.',
    nearbyAreas: ['Preet Vihar', 'Shahdara', 'Mayur Vihar', 'Vaishali', 'Noida Sector 18'],
    guidancePoints: [
      'Clarity on East Delhi vs. adjoining UP NCR jurisdictional rules',
      'Documentation checklists for Arya Samaj ceremonies and subsequent registration',
      'Direct WhatsApp enquiry support for swift initial guidance',
    ],
  },
  {
    slug: 'vasant-kunj',
    name: 'Vasant Kunj',
    zone: 'South-West Delhi',
    headline: 'Private Marriage Consultancy Guidance for Vasant Kunj',
    summary:
      'Discreet, thorough guidance on civil court marriage, inter-religion marriage procedures, and official marriage registration for couples in Vasant Kunj and nearby areas.',
    localAngle:
      'Couples in Vasant Kunj frequently seek highly confidential consultations for inter-faith unions or formal documentation after overseas or destination weddings. We help verify applicable Indian registration requirements and document apostille readiness concepts.',
    nearbyAreas: ['Saket', 'Dwarka', 'South Delhi', 'Gurugram DLF Phases'],
    guidancePoints: [
      'Confidential consultations tailored to inter-religion and inter-caste couples',
      'Careful review of marital status affidavits and identity proofs',
      'Honest explanation that government certificates are issued only by competent authorities',
    ],
  },
  {
    slug: 'connaught-place',
    name: 'Connaught Place',
    zone: 'Central Delhi',
    headline: 'Legal Marriage Consultancy Guidance Near Connaught Place',
    summary:
      'Accessible, transparent consultancy for couples working or residing around Connaught Place who need accurate information on court marriage, Arya Samaj ceremonies, and registration.',
    localAngle:
      'For working professionals across Central Delhi looking to plan their legal marriage smoothly around office hours, Mera Bandhan provides pre-consultation document checklists and clear step-by-step guidance from first enquiry onward.',
    nearbyAreas: ['Karol Bagh', 'Janpath', 'Mandi House', 'Patel Nagar', 'Lajpat Nagar'],
    guidancePoints: [
      'Convenient digital document checklist review prior to formal scheduling',
      'Transparent overview of statutory obligations under Indian marriage laws',
      'Direct follow-up for court marriage, Arya Samaj, and registration queries',
    ],
  },
];

export const ALL_DELHI_AREA_LIST = [
  'Lajpat Nagar',
  'South Delhi',
  'Rohini',
  'Pitampura',
  'Dwarka',
  'Janakpuri',
  'Karol Bagh',
  'Rajouri Garden',
  'Uttam Nagar',
  'Burari',
  'Model Town',
  'Shahdara',
  'Laxmi Nagar',
  'Preet Vihar',
  'Saket',
  'Vasant Kunj',
  'Connaught Place',
];
