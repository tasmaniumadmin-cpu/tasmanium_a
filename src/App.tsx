import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SERVICES } from './data/tasmaniumData';
import { HomePage } from './pages/HomePage';
import { PageRoute } from './types';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })),
);
const ClientsPage = lazy(() =>
  import('./pages/ClientsPage').then((m) => ({ default: m.ClientsPage })),
);
const AuditPage = lazy(() =>
  import('./pages/AuditPage').then((m) => ({ default: m.AuditPage })),
);

const VALID_ROUTES: PageRoute[] = ['home', 'services', 'cases', 'clients', 'contact'];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((nextRoute: PageRoute) => {
    if (window.location.hash !== `#${nextRoute}`) {
      window.location.hash = nextRoute;
    }
    if (nextRoute !== 'cases') setSelectedCaseId(null);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openCaseStudy = useCallback((caseId: string) => {
    setSelectedCaseId(caseId);
    window.location.hash = 'cases';
    setRoute('cases');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openContact = useCallback(
    (topic?: string) => {
      setPreselectedTopic(topic);
      navigateTo('contact');
    },
    [navigateTo],
  );

  const openContactFromFloating = useCallback(() => {
    openContact();
  }, [openContact]);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white">
      <Navbar activeRoute={route} onNavigate={navigateTo} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            services={SERVICES}
            onNavigate={navigateTo}
            onContact={openContact}
          />
        )}

        {route !== 'home' && (
          <Suspense
            fallback={
              <div className="max-w-[1200px] mx-auto px-6 py-24 text-sm text-[#A1A1A6]">
                Loading...
              </div>
            }
          >
            {route === 'services' && (
              <ServicesPage services={SERVICES} onContact={openContact} />
            )}

            {route === 'cases' && (
              <CaseStudiesPage
                selectedCaseId={selectedCaseId}
                onSelectCase={setSelectedCaseId}
                onContact={openContact}
              />
            )}

            {route === 'clients' && (
              <ClientsPage
                onOpenCase={openCaseStudy}
                onContact={openContact}
              />
            )}

            {route === 'contact' && <AuditPage initialTopic={preselectedTopic} />}
          </Suspense>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <FloatingContact onOpenContactPage={openContactFromFloating} />
    </div>
  );
}
