import { useEffect, useState } from 'react';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CASE_STUDIES, CLIENT_ROSTER, SERVICES } from './data/tasmaniumData';
import { AuditPage } from './pages/AuditPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ClientsPage } from './pages/ClientsPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PageRoute } from './types';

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

  const navigateTo = (nextRoute: PageRoute) => {
    if (window.location.hash !== `#${nextRoute}`) {
      window.location.hash = nextRoute;
    }
    if (nextRoute !== 'cases') setSelectedCaseId(null);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCaseStudy = (caseId: string) => {
    setSelectedCaseId(caseId);
    window.location.hash = 'cases';
    setRoute('cases');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openContact = (topic?: string) => {
    setPreselectedTopic(topic);
    navigateTo('contact');
  };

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

        {route === 'services' && (
          <ServicesPage services={SERVICES} onContact={openContact} />
        )}

        {route === 'cases' && (
          <CaseStudiesPage
            caseStudies={CASE_STUDIES}
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            onContact={openContact}
          />
        )}

        {route === 'clients' && (
          <ClientsPage
            clients={CLIENT_ROSTER}
            onOpenCase={openCaseStudy}
            onContact={openContact}
          />
        )}

        {route === 'contact' && <AuditPage initialTopic={preselectedTopic} />}
      </main>

      <Footer onNavigate={navigateTo} />
      <FloatingContact onOpenContactPage={() => openContact()} />
    </div>
  );
}
