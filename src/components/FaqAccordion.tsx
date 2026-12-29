import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

export interface SimpleFaqItem {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({items, defaultOpenFirst = true}: {items: SimpleFaqItem[]; defaultOpenFirst?: boolean}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenFirst ? 0 : null);

  return (
    <div className="divide-y divide-[#681C32]/12 border-t border-b border-[#681C32]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id || item.question} className="py-1">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-4 sm:py-5 flex items-start justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-editorial text-xl sm:text-[22px] font-semibold text-[#292929] group-hover:text-[#681C32] transition-colors leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-[#8C6A27] shrink-0 mt-1 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#681C32]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#5C534E] max-w-3xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
