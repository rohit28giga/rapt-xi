import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import AnnouncementBanner from './components/AnnouncementBanner';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ContactUs from './components/ContactUs';
import AdminSubmissions from './components/AdminSubmissions';
import TeamSection from './components/TeamSection';
import Landing from './components/redesign/Landing';
import ResourcesPage from './components/ResourcesPage';
import LegalPage from './components/LegalPage';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState(window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to the top on route change, or to the hash target when one is given.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const timer = window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 0);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentRoute]);

  const handleNavigate = (path: string) => {
    const [pathname, hash] = path.split('#');
    const nextPath = pathname || '/';
    const nextHash = hash ? `#${hash}` : '';
    const samePath = nextPath === currentRoute;
    window.history.pushState({}, '', `${nextPath}${nextHash}`);
    setCurrentRoute(nextPath);
    if (samePath) {
      if (nextHash) {
        const el = document.querySelector(nextHash);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  };

  const isTeam = currentRoute === '/team';
  const isContact = currentRoute === '/contact';
  const isAdmin = currentRoute === '/admin';
  const isResources = currentRoute === '/resources';
  const isPrivacy = currentRoute === '/privacy';
  const isTerms = currentRoute === '/terms';
  const isLanding = !isTeam && !isContact && !isAdmin && !isResources && !isPrivacy && !isTerms;

  return (
    <div className="relative flex min-h-screen flex-col font-sans text-[var(--ink)]">
      <AnnouncementBanner />
      <Navbar onNavigate={handleNavigate} currentRoute={currentRoute} />

      <div className="flex-1">
        {isLanding ? (
          <Landing onNavigate={handleNavigate} />
        ) : isTeam ? (
          <TeamSection />
        ) : isContact ? (
          <ContactUs onNavigate={handleNavigate} />
        ) : isAdmin ? (
          <div className="pt-6">
            <AdminSubmissions />
          </div>
        ) : isResources ? (
          <ResourcesPage onNavigate={handleNavigate} />
        ) : isPrivacy ? (
          <LegalPage kind="privacy" onNavigate={handleNavigate} />
        ) : isTerms ? (
          <LegalPage kind="terms" onNavigate={handleNavigate} />
        ) : (
          <Landing onNavigate={handleNavigate} />
        )}
      </div>

      <ChatBot />
      <Footer onNavigate={handleNavigate} currentRoute={currentRoute} />
    </div>
  );
};

export default App;
