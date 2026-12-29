import {useMemo, useState} from 'react';
import {Search} from 'lucide-react';
import {FAQS, type FaqItem} from '../data/faqsData';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';
import {PageHero} from '../components/PageHero';
import {FaqAccordion} from '../components/FaqAccordion';
import {EnquiryForm} from '../components/EnquiryForm';

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Court Marriage',
  'Arya Samaj',
  'Documents & Eligibility',
  'Registration & Process',
];

export function FaqsPage() {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions – Court & Arya Samaj Marriage | Mera Bandhan"
        description="Find accurate answers to 18 common questions on court marriage in Delhi, Special Marriage Act notice periods, Arya Samaj marriage legality, documents, and registration."
        path={ROUTES.faqs}
        structuredData={structuredData}
      />

      <PageHero
        breadcrumbs={[{label: 'Frequently Asked Questions'}]}
        kicker="Honest Legal Awareness"
        title="Frequently Asked Questions"
        description="Clear, responsible answers to the questions couples ask most about court marriage, Arya Samaj procedures, documentation, witnesses, and official registration across Delhi NCR."
        showActions={false}
      />

      <section className="py-14 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Search & Category Filter */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="h-4 w-4 text-[#8C6A27] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. witnesses, Special Marriage Act, inter-religion...)"
                className="w-full rounded-lg border border-[#681C32]/20 bg-[#FFFFFF] pl-10 pr-4 py-3 text-sm text-[#292929] placeholder:text-[#5C534E]/65 focus:border-[#681C32] focus:ring-2 focus:ring-[#681C32]/15 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#681C32] text-[#FFF9F0]'
                      : 'bg-[#FFFFFF] border border-[#681C32]/18 text-[#5C534E] hover:text-[#681C32] hover:border-[#681C32]/35'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <FaqAccordion items={filtered} />
          ) : (
            <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-8 text-center space-y-2">
              <p className="font-editorial text-2xl text-[#681C32]">No matching questions found</p>
              <p className="text-sm text-[#5C534E]">
                Try clearing your search or ask us directly using the consultation form below.
              </p>
            </div>
          )}

          <div className="pt-8">
            <EnquiryForm
              heading="Have a Question Not Listed Here?"
              subheading="Send us your question privately and we will respond with clear, tailored guidance."
            />
          </div>
        </div>
      </section>
    </>
  );
}
