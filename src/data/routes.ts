export const ROUTES = {
  home: '/',
  about: '/about-us',
  courtMarriage: '/court-marriage-in-delhi',
  aryaSamaj: '/arya-samaj-marriage-in-delhi',
  registration: '/marriage-registration-in-delhi',
  interCaste: '/inter-caste-marriage',
  interReligion: '/inter-religion-marriage',
  urgent: '/urgent-marriage-assistance',
  documents: '/documents-required-for-court-marriage',
  procedure: '/court-marriage-procedure',
  gurugram: '/marriage-services-in-gurugram',
  noida: '/marriage-services-in-noida',
  ghaziabad: '/marriage-services-in-ghaziabad',
  faridabad: '/marriage-services-in-faridabad',
  faqs: '/faqs',
  contact: '/contact-us',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
  disclaimer: '/legal-disclaimer',
  admin: '/admin-enquiries',
} as const;

export const SERVICE_NAV_ITEMS = [
  {label: 'Court Marriage in Delhi', path: ROUTES.courtMarriage, desc: 'Special Marriage Act, 1954 guidance'},
  {label: 'Arya Samaj Marriage', path: ROUTES.aryaSamaj, desc: 'Ceremony eligibility & post-marriage steps'},
  {label: 'Marriage Registration', path: ROUTES.registration, desc: 'Existing & Arya Samaj registration support'},
  {label: 'Inter-Caste Marriage', path: ROUTES.interCaste, desc: 'Private, law-aware guidance for couples'},
  {label: 'Inter-Religion Marriage', path: ROUTES.interReligion, desc: 'Special Marriage Act notice & procedures'},
  {label: 'Urgent Marriage Assistance', path: ROUTES.urgent, desc: 'Lawful documentation readiness support'},
  {label: 'Documents Required', path: ROUTES.documents, desc: 'Interactive checklist for bride, groom & witnesses'},
  {label: 'Court Marriage Procedure', path: ROUTES.procedure, desc: '7-step statutory timeline & comparison'},
] as const;

export const NCR_NAV_ITEMS = [
  {label: 'Gurugram', path: ROUTES.gurugram, desc: 'DLF Phases, Sohna Rd, Golf Course Rd & Sectors'},
  {label: 'Noida', path: ROUTES.noida, desc: 'Sectors 18–104, Greater Noida & West'},
  {label: 'Ghaziabad', path: ROUTES.ghaziabad, desc: 'Indirapuram, Vaishali, Vasundhara & Raj Nagar'},
  {label: 'Faridabad', path: ROUTES.faridabad, desc: 'Sectors 15–37 & Neharpar'},
] as const;
