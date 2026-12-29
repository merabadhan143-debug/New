import {MessageCircle, Phone} from 'lucide-react';
import {Breadcrumbs, type BreadcrumbItem} from './Breadcrumbs';
import {SafeImage} from './SafeImage';
import {useContactActions} from '../context/ContactActionContext';
import {useRouter} from '../context/RouterContext';
import {ROUTES} from '../data/routes';
import {SITE_CONFIG} from '../config/siteConfig';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  whatsappService?: string;
  whatsappArea?: string;
  showActions?: boolean;
}

export function PageHero({
  breadcrumbs,
  kicker,
  title,
  description,
  image,
  imageAlt,
  whatsappService,
  whatsappArea,
  showActions = true,
}: PageHeroProps) {
  const {openWhatsApp} = useContactActions();
  const {navigate} = useRouter();

  return (
    <section className="bg-[#FFFFFF] border-b border-[#681C32]/10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className={`grid grid-cols-1 ${image ? 'lg:grid-cols-12 gap-10 lg:gap-12 items-stretch' : ''}`}>
          <div className={`${image ? 'lg:col-span-7' : 'max-w-3xl'} flex flex-col justify-center space-y-5`}>
            <Breadcrumbs items={breadcrumbs} />
            <p className="text-xs font-medium tracking-wide text-[#8C6A27]">{kicker}</p>
            <h1 className="text-[clamp(2.1rem,3.6vw,3.35rem)] font-semibold leading-[1.1] tracking-tight text-[#681C32]">
              {title}
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#5C534E] max-w-2xl">
              {description}
            </p>
            {showActions && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate(`${ROUTES.contact}#enquiry-form`)}
                  className="inline-flex items-center justify-center rounded-lg bg-[#681C32] hover:bg-[#4E1324] text-[#FFF9F0] px-6 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Free Consultation
                </button>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#681C32]/25 hover:bg-[#F5ECEE] text-[#681C32] px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE_CONFIG.phoneRaw}
                </a>
                <button
                  type="button"
                  onClick={() => openWhatsApp(whatsappService || title, whatsappArea)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B6B44] hover:bg-[#155536] text-[#FFFFFF] px-5 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </button>
              </div>
            )}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <SafeImage
                src={image}
                alt={imageAlt || title}
                fallbackTitle={title}
                loading="eager"
                className="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-xl border border-[#C6A15B]/30"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
