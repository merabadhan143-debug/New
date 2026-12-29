import {ChevronRight} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {ROUTES} from '../data/routes';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export function Breadcrumbs({items, light = false}: {items: BreadcrumbItem[]; light?: boolean}) {
  const textBase = light ? 'text-[#FFF9F0]/80' : 'text-[#5C534E]';
  const textActive = light ? 'text-[#FFF9F0]' : 'text-[#681C32]';
  const hoverClass = light ? 'hover:text-[#E8D7B2]' : 'hover:text-[#681C32]';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs ${textBase}`}>
      <Link to={ROUTES.home} className={`transition-colors whitespace-nowrap ${hoverClass}`}>
        Home
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60 shrink-0" aria-hidden="true" />
            {item.path && !isLast ? (
              <Link to={item.path} className={`transition-colors whitespace-nowrap ${hoverClass}`}>
                {item.label}
              </Link>
            ) : (
              <span className={`font-medium ${textActive}`}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
