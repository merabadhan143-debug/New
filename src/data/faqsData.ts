export interface FaqItem {
  id: string;
  category: 'Court Marriage' | 'Arya Samaj' | 'Documents & Eligibility' | 'Registration & Process';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Court Marriage',
    question: 'How can I get married through court marriage in Delhi?',
    answer:
      'Court marriage in Delhi generally follows the Special Marriage Act, 1954. Both partners must meet statutory eligibility conditions, prepare valid age, identity, and residence proofs, submit a Notice of Intended Marriage to the competent Marriage Officer, complete the applicable statutory notice period, and then solemnize the marriage in the presence of three witnesses. Mera Bandhan assists with understanding the procedure, preparing documentation checklists, and coordinating step-by-step guidance.',
  },
  {
    id: 'faq-2',
    category: 'Documents & Eligibility',
    question: 'What is the minimum legal age for marriage in India?',
    answer:
      'Under applicable Indian marriage laws, including the Special Marriage Act, 1954 and the Hindu Marriage Act, 1955, the minimum legal age for marriage is 21 years for the groom and 18 years for the bride. Valid proof of date of birth is mandatory before proceeding with any marriage solemnization or registration application.',
  },
  {
    id: 'faq-3',
    category: 'Court Marriage',
    question: 'Can couples from different states marry in Delhi?',
    answer:
      'Yes, couples from different states may apply under the Special Marriage Act, 1954 in Delhi if at least one of the parties has resided within the jurisdiction of the concerned Marriage Officer for a continuous period of at least 30 days immediately preceding the date of the notice. Specific proof requirements depend on the jurisdiction and circumstances of the couple.',
  },
  {
    id: 'faq-4',
    category: 'Documents & Eligibility',
    question: 'Is parental permission required for adults to marry?',
    answer:
      'Under Indian law, two consenting adults who have attained the minimum legal age (18 for the bride and 21 for the groom) and satisfy all statutory eligibility criteria—such as not having a living spouse and not falling within prohibited degrees of relationship—do not legally require parental permission to marry.',
  },
  {
    id: 'faq-5',
    category: 'Court Marriage',
    question: 'Can inter-caste couples marry legally in Delhi NCR?',
    answer:
      'Yes. Indian law fully protects the right of consenting eligible adults to enter into an inter-caste marriage. Depending on the personal laws applicable to both partners, couples may choose a marriage under the Hindu Marriage Act, 1955 (followed by registration) or a civil court marriage under the Special Marriage Act, 1954.',
  },
  {
    id: 'faq-6',
    category: 'Court Marriage',
    question: 'Can couples from different religions marry legally?',
    answer:
      'Yes. Couples belonging to different religions can legally marry in India under the Special Marriage Act, 1954 without either partner needing to change their religion. The Act provides a secular civil marriage framework subject to notice, eligibility, and statutory verification procedures before a competent Marriage Officer.',
  },
  {
    id: 'faq-7',
    category: 'Documents & Eligibility',
    question: 'What documents are required for court marriage?',
    answer:
      'Typical documentation includes proof of age (such as Class 10 certificate, birth certificate, or passport), government-issued identity proof, address proof for both bride and groom, recent passport-size photographs, and marital status declarations or supporting decrees (such as a divorce decree or spouse death certificate, where applicable). Witnesses must also carry valid identity and address proof. Exact document requirements vary depending on the applicable law, district office, and individual background.',
  },
  {
    id: 'faq-8',
    category: 'Documents & Eligibility',
    question: 'How many witnesses are required?',
    answer:
      'Under the Special Marriage Act, 1954, three adult witnesses are required at the time of solemnization of the marriage. For registration of an already solemnized marriage under personal law rules, the required number of witnesses typically differs (commonly two witnesses under Delhi marriage registration rules, though exact requirements depend on the applicable authority and form).',
  },
  {
    id: 'faq-9',
    category: 'Court Marriage',
    question: 'What is the Special Marriage Act, 1954?',
    answer:
      'The Special Marriage Act, 1954 is an Act of the Parliament of India that provides a special form of civil marriage for eligible citizens regardless of their religion, caste, or community. It outlines the eligibility criteria, 30-day notice requirement, objection handling, solemnization before a Marriage Officer, and issuance of an official marriage certificate.',
  },
  {
    id: 'faq-10',
    category: 'Arya Samaj',
    question: 'What is the difference between Arya Samaj marriage and court marriage?',
    answer:
      'An Arya Samaj marriage is a traditional Vedic ceremony conducted by an Arya Samaj Mandir for eligible parties under applicable personal-law frameworks (primarily the Hindu Marriage Act, 1955 / Arya Marriage Validation Act, 1937), after which the couple typically applies for official government marriage registration. A court marriage under the Special Marriage Act, 1954 is a civil marriage solemnized directly before a government-appointed Marriage Officer after a statutory notice period.',
  },
  {
    id: 'faq-11',
    category: 'Arya Samaj',
    question: 'Is Arya Samaj marriage legally recognized?',
    answer:
      'An Arya Samaj marriage solemnized between two eligible parties who meet the legal conditions of the applicable personal law (including age, marital status, and religion eligibility) is recognized as a valid ceremony. However, couples should note that an Arya Samaj temple certificate is a ceremony certificate—not a government-issued marriage registration certificate—so obtaining formal registration from the competent Registrar of Marriages is strongly advised for official, visa, banking, and legal purposes.',
  },
  {
    id: 'faq-12',
    category: 'Arya Samaj',
    question: 'Can any inter-religious couple marry through Arya Samaj?',
    answer:
      'No—it is important not to assume every inter-religious couple can automatically marry under Arya Samaj procedures. Arya Samaj ceremonies generally apply to eligible Hindus, Buddhists, Jains, and Sikhs (or persons legally qualified under applicable personal-law provisions). Inter-religious couples who do not wish to follow personal-law provisions should consider the secular Special Marriage Act, 1954. We explain the legal considerations accurately during consultation.',
  },
  {
    id: 'faq-13',
    category: 'Registration & Process',
    question: 'How can I register an Arya Samaj marriage?',
    answer:
      'After an eligible Arya Samaj marriage ceremony is completed, the couple can apply to register the marriage with the competent Registrar of Marriages (such as the relevant Sub-Divisional Magistrate or Marriage Registration Officer) under the applicable state registration rules. Required materials typically include the Arya Samaj certificate, wedding photographs, priest declaration or supporting affidavit, ID/age/address proofs, and witness records. Issuance is subject to authority verification.',
  },
  {
    id: 'faq-14',
    category: 'Court Marriage',
    question: 'How long does court marriage take?',
    answer:
      'Under the Special Marriage Act, 1954, the law mandates a 30-day notice period after the Notice of Intended Marriage is submitted, during which lawful objections may be heard. Processing and appointment timelines beyond the statutory period depend on the concerned Marriage Officer’s schedule and document completeness. We do not promise guaranteed fixed timelines or bypassing of statutory notice periods.',
  },
  {
    id: 'faq-15',
    category: 'Registration & Process',
    question: 'Can I apply for marriage registration after my wedding?',
    answer:
      'Yes. Couples whose marriage has already been solemnized through Hindu, Sikh, Jain, Buddhist, Muslim, Christian, or other recognized ceremonies can apply for official marriage registration before the competent authority with jurisdiction. Proof of solemnization (such as wedding photographs, invitation card, and ceremony certificate), identity/age/address proofs, and witness details are generally needed.',
  },
  {
    id: 'faq-16',
    category: 'Registration & Process',
    question: 'Can you guarantee a same-day court marriage or bypass the 30-day notice?',
    answer:
      'No. Mera Bandhan strictly follows Indian law. No private consultancy can legally waive the statutory notice period under the Special Marriage Act, 1954, issue government certificates, or guarantee same-day court marriage. If your situation is time-sensitive, we can help you prepare documents promptly and understand all lawful procedures available to you.',
  },
  {
    id: 'faq-17',
    category: 'Documents & Eligibility',
    question: 'Are previously divorced or widowed individuals eligible to remarry?',
    answer:
      'Yes, provided the earlier marriage has been legally dissolved by a final decree of divorce from a competent court, or the previous spouse is deceased. Certified copies of the divorce decree or death certificate must be submitted alongside standard identity, age, and residence proofs.',
  },
  {
    id: 'faq-18',
    category: 'Registration & Process',
    question: 'How can I contact Mera Bandhan for a confidential consultation?',
    answer:
      'You can reach Mera Bandhan by submitting the consultation enquiry form on our website, using the WhatsApp button to send a pre-filled message for your specific service, or clicking the call button once our official number is configured. All consultations and submitted details are handled confidentially.',
  },
];
