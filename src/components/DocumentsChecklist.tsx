import {useState} from 'react';
import {Check, Printer, RotateCcw} from 'lucide-react';

interface ChecklistGroup {
  id: 'bride' | 'groom' | 'witnesses';
  title: string;
  subtitle: string;
  items: Array<{id: string; label: string; note: string}>;
}

const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: 'bride',
    title: 'Bride Documents',
    subtitle: 'Minimum legal age: 18 years completed',
    items: [
      {id: 'b-age', label: 'Age Proof', note: 'Class 10 certificate, birth certificate, or passport'},
      {id: 'b-id', label: 'Identity Proof', note: 'Aadhaar card, PAN card, voter ID, or passport'},
      {id: 'b-addr', label: 'Address Proof', note: 'Aadhaar, passport, utility bill, or accepted rent record'},
      {id: 'b-photo', label: 'Passport-Size Photographs', note: 'Recent clear color photographs (typically 4–6 copies)'},
      {
        id: 'b-status',
        label: 'Marital Status Declaration / Supporting Decree',
        note: 'Unmarried declaration, or certified divorce decree / death certificate if applicable',
      },
    ],
  },
  {
    id: 'groom',
    title: 'Groom Documents',
    subtitle: 'Minimum legal age: 21 years completed',
    items: [
      {id: 'g-age', label: 'Age Proof', note: 'Class 10 certificate, birth certificate, or passport'},
      {id: 'g-id', label: 'Identity Proof', note: 'Aadhaar card, PAN card, voter ID, or passport'},
      {id: 'g-addr', label: 'Address Proof', note: 'Aadhaar, passport, utility bill, or accepted rent record'},
      {id: 'g-photo', label: 'Passport-Size Photographs', note: 'Recent clear color photographs (typically 4–6 copies)'},
      {
        id: 'g-status',
        label: 'Marital Status Declaration / Supporting Decree',
        note: 'Unmarried declaration, or certified divorce decree / death certificate if applicable',
      },
    ],
  },
  {
    id: 'witnesses',
    title: 'Witness Documents',
    subtitle: '3 adult witnesses (Special Marriage Act) · typically 2 for existing registration',
    items: [
      {id: 'w-id', label: 'Valid Identity Proof', note: 'Aadhaar card, PAN card, voter ID, or passport for each witness'},
      {id: 'w-addr', label: 'Address Proof (where required)', note: 'Matching current residential proof as sought by authority'},
      {id: 'w-photo', label: 'Passport-Size Photographs (where applicable)', note: 'Recent color photographs for registration forms'},
      {id: 'w-age', label: 'Age Eligibility Verification', note: 'Witnesses must be adults (18+ years) with original ID on appointment day'},
    ],
  },
];

export function DocumentsChecklist({showPrint = true}: {showPrint?: boolean}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const totalItems = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  const completedCount = Object.values(checked).filter(Boolean).length;

  const toggle = (id: string) => {
    setChecked((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#681C32]/12">
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-[#292929]">
            Document Readiness Checklist
          </p>
          <p className="text-xs text-[#5C534E] tabular-nums">
            {completedCount} of {totalItems} items checked locally for your preparation
          </p>
        </div>

        <div className="flex items-center gap-2.5 no-print">
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => setChecked({})}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#681C32]/20 text-xs font-medium text-[#5C534E] hover:text-[#681C32] hover:bg-[#F5ECEE] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
          {showPrint && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#681C32]/25 text-xs font-medium text-[#681C32] hover:bg-[#F5ECEE] transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Checklist
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CHECKLIST_GROUPS.map((group) => (
          <div
            key={group.id}
            className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-semibold text-[#681C32]">{group.title}</h3>
              <p className="text-xs text-[#8C6A27] mt-1 pb-4 border-b border-[#681C32]/10">
                {group.subtitle}
              </p>

              <ul className="divide-y divide-[#681C32]/8 mt-2">
                {group.items.map((item) => {
                  const isDone = Boolean(checked[item.id]);
                  return (
                    <li key={item.id} className="py-3">
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        className="w-full flex items-start gap-3 text-left group cursor-pointer"
                        aria-pressed={isDone}
                      >
                        <span
                          className={`mt-0.5 h-5 w-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            isDone
                              ? 'bg-[#681C32] border-[#681C32] text-[#FFF9F0]'
                              : 'border-[#C6A15B] bg-[#FFF9F0] group-hover:border-[#681C32]'
                          }`}
                        >
                          {isDone && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                        </span>
                        <span className="space-y-0.5">
                          <span
                            className={`block text-sm font-medium transition-colors ${
                              isDone ? 'text-[#5C534E] line-through' : 'text-[#292929]'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block text-xs text-[#5C534E] leading-relaxed">
                            {item.note}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#5C534E] leading-relaxed">
        Important note: Document requirements vary according to the applicable marriage law (Special Marriage Act, 1954 vs. personal law registration rules), district jurisdiction, nationality/residency status, and individual circumstances. Original documents should be carried for verification before the competent authority.
      </p>
    </div>
  );
}
