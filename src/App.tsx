import {useEffect} from 'react';
import {RouterProvider, Link, useRouter} from './context/RouterContext';
import {ContactActionProvider} from './context/ContactActionContext';
import {SITE_CONFIG} from './config/siteConfig';
import {ROUTES} from './data/routes';
import {DELHI_HUB_PAGES} from './data/locationsData';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {FloatingActions} from './components/FloatingActions';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {CourtMarriagePage} from './pages/CourtMarriagePage';
import {AryaSamajPage} from './pages/AryaSamajPage';
import {MarriageRegistrationPage} from './pages/MarriageRegistrationPage';
import {InterCasteMarriagePage} from './pages/InterCasteMarriagePage';
import {InterReligionMarriagePage} from './pages/InterReligionMarriagePage';
import {UrgentMarriagePage} from './pages/UrgentMarriagePage';
import {DocumentsRequiredPage} from './pages/DocumentsRequiredPage';
import {CourtMarriageProcedurePage} from './pages/CourtMarriageProcedurePage';
import {RegionalLocationPage} from './pages/RegionalLocationPage';
import {DelhiHubPage} from './pages/DelhiHubPage';
import {FaqsPage} from './pages/FaqsPage';
import {ContactPage} from './pages/ContactPage';
import {LegalDisclaimerPage, PrivacyPolicyPage, TermsPage} from './pages/LegalPages';
import {AdminPortalPage} from './pages/AdminPortalPage';

function NotFoundPage() {
  return (
    <section className="py-24 bg-[#FFF9F0] text-center px-4">
      <div className="mx-auto max-w-lg space-y-5">
        <p className="font-editorial text-6xl font-semibold text-[#C6A15B]">404</p>
        <h1 className="text-4xl font-semibold text-[#681C32]">Page Not Found</h1>
        <p className="text-sm text-[#5C534E] leading-relaxed">
          The page you are looking for may have moved. Explore our main marriage consultancy guides below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to={ROUTES.home}
            className="inline-flex items-center justify-center rounded-lg bg-[#681C32] text-[#FFF9F0] px-5 py-2.5 text-sm font-medium hover:bg-[#4E1324] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to={ROUTES.contact}
            className="inline-flex items-center justify-center rounded-lg border border-[#681C32]/25 text-[#681C32] px-5 py-2.5 text-sm font-medium hover:bg-[#F5ECEE] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  const {pathname} = useRouter();

  // Optional GA4 readiness: only injected if VITE_GA_MEASUREMENT_ID is explicitly provided
  useEffect(() => {
    const id = SITE_CONFIG.gaMeasurementId;
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    if (document.querySelector(`script[data-ga-id="${id}"]`)) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.setAttribute('data-ga-id', id);
    document.head.appendChild(script);

    const w = window as unknown as {dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void};
    w.dataLayer = w.dataLayer || [];
    w.gtag = (...args: unknown[]) => {
      w.dataLayer?.push(args);
    };
    w.gtag('js', new Date());
    w.gtag('config', id);
  }, []);

  const renderPage = () => {
    switch (pathname) {
      case ROUTES.home:
        return <HomePage />;
      case ROUTES.about:
        return <AboutPage />;
      case ROUTES.courtMarriage:
        return <CourtMarriagePage />;
      case ROUTES.aryaSamaj:
        return <AryaSamajPage />;
      case ROUTES.registration:
        return <MarriageRegistrationPage />;
      case ROUTES.interCaste:
        return <InterCasteMarriagePage />;
      case ROUTES.interReligion:
        return <InterReligionMarriagePage />;
      case ROUTES.urgent:
        return <UrgentMarriagePage />;
      case ROUTES.documents:
        return <DocumentsRequiredPage />;
      case ROUTES.procedure:
        return <CourtMarriageProcedurePage />;
      case ROUTES.gurugram:
        return <RegionalLocationPage cityKey="gurugram" />;
      case ROUTES.noida:
        return <RegionalLocationPage cityKey="noida" />;
      case ROUTES.ghaziabad:
        return <RegionalLocationPage cityKey="ghaziabad" />;
      case ROUTES.faridabad:
        return <RegionalLocationPage cityKey="faridabad" />;
      case ROUTES.faqs:
        return <FaqsPage />;
      case ROUTES.contact:
        return <ContactPage />;
      case ROUTES.privacy:
        return <PrivacyPolicyPage />;
      case ROUTES.terms:
        return <TermsPage />;
      case ROUTES.disclaimer:
        return <LegalDisclaimerPage />;
      case ROUTES.admin:
        return <AdminPortalPage />;
      default: {
        if (pathname.startsWith('/locations/')) {
          const slug = pathname.replace('/locations/', '');
          const hub = DELHI_HUB_PAGES.find((h) => h.slug === slug);
          if (hub) {
            return <DelhiHubPage hub={hub} />;
          }
        }
        return <NotFoundPage />;
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F0] text-[#292929]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <ContactActionProvider>
        <AppShell />
      </ContactActionProvider>
    </RouterProvider>
  );
}
