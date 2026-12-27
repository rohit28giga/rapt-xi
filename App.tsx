import React, { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import AnnouncementBanner from './components/AnnouncementBanner';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ContactUs from './components/ContactUs';
import AdminSubmissions from './components/AdminSubmissions';
import TeamSection from './components/TeamSection';
import HeroExperience from './components/HeroExperience';
import FeatureJourney from './components/landing/FeatureJourney';
import FinaleSection from './components/landing/FinaleSection';
import { ensureGsap } from './lib/anim';

/* The WebGL liquid-glass stage is loaded lazily so text and layout paint first. */
const GlassStage = lazy(() => import('./components/three/GlassStage'));

const PageBackdrop: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0" />
);

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState(window.location.pathname || '/');

  const isTeam = currentRoute === '/team';
  const isContact = currentRoute === '/contact';
  const isAdmin = currentRoute === '/admin';
  const isLanding = !isTeam && !isContact && !isAdmin;

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    // Recalculate scroll scenes after a route change renders.
    const { ScrollTrigger } = ensureGsap();
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => window.clearTimeout(timer);
  }, [currentRoute]);

  const handleNavigate = (path: string) => {
    setCurrentRoute(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="relative min-h-screen font-sans text-[var(--ink)]">
      <AnnouncementBanner />
      <Navbar onNavigate={handleNavigate} currentRoute={currentRoute} />

      {isLanding ? (
        <>
          <Suspense fallback={null}>
            <GlassStage />
          </Suspense>
          <main className="relative z-10">
            <HeroExperience />
            <FeatureJourney />
            <FinaleSection onNavigate={handleNavigate} />
            <TeamSection embedded />
          </main>
        </>
      ) : (
        <>
          <PageBackdrop />
          <main className="relative z-10 pt-28">
            {isTeam ? <TeamSection /> : isContact ? <ContactUs /> : <AdminSubmissions />}
          </main>
        </>
      )}

      <ChatBot />
      <Footer onNavigate={handleNavigate} currentRoute={currentRoute} />
    </div>
  );
};

export default App;
