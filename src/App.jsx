import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './components/WhatsAppIcon';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ArchitecturalMarquee from './components/ArchitecturalMarquee';
import RenderVsReality from './components/RenderVsReality';
import ProcessTimeline from './components/ProcessTimeline';
import ProjectsShowcase from './components/ProjectsShowcase';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DivisionPage from './pages/DivisionPage';
import PeacockPage from './pages/PeacockPage';
import { CONTACT_INFO, DIVISIONS } from './data/smData';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [prefilledInquiry, setPrefilledInquiry] = useState(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToQuote = (division = 'SM Construction', service = 'Residential Construction') => {
    setPrefilledInquiry({ division, service, ts: Date.now() });
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeDivisionPage = DIVISIONS.find((d) => d.route === currentPath);

  if (currentPath === '/peacock' || currentPath === '/peacock/') {
    return <PeacockPage />;
  }

  return (
    <div id="top" className="min-h-screen bg-white text-[#0A193B] overflow-x-clip">
      <Navbar currentPath={currentPath} onNavigate={navigate} onQuoteClick={() => jumpToQuote()} />

      <main key={currentPath} className="animate-page-enter">
        {activeDivisionPage ? (
          <DivisionPage
            key={activeDivisionPage.id}
            division={activeDivisionPage}
            onNavigate={navigate}
          />
        ) : (
          <>
            <HeroSection onNavigate={navigate} onQuoteClick={() => jumpToQuote()} />
            <ArchitecturalMarquee />
            <RenderVsReality />
            <ProcessTimeline />
            <ProjectsShowcase onInquireProject={jumpToQuote} />
            <ContactSection prefilledInquiry={prefilledInquiry} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Floating Quick Call & WhatsApp Action Bar */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col gap-2 sm:gap-2.5">
        <a
          href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        >
          <WhatsAppIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
        </a>
        <a
          href={`tel:${CONTACT_INFO.phones[0]}`}
          aria-label="Call SM Group's"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0A193B] border border-[#C99A2E]/60 text-[#E4BE5A] shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
