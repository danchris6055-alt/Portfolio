import React, { useState, useEffect } from 'react';
import { db } from './services/db';

// Public components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { VisualGrid } from './components/VisualGrid';
import { VoiceOfSatisfaction } from './components/VoiceOfSatisfaction';
import { Statistics } from './components/Statistics';
import { Services } from './components/Services';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Testimonials } from './components/Testimonials';
import { ClientLogos } from './components/ClientLogos';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

// Project Pages
import { LogoAndGraphicsPage } from './pages/LogoAndGraphicsPage';
import { DigitalMarketingPage } from './pages/DigitalMarketingPage';
import { OthersPage } from './pages/OthersPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';

// Admin
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash ? window.location.hash.substring(1) : '/');
  const [isAdminAuth, setIsAdminAuth] = useState(db.checkAuth());

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash ? window.location.hash.substring(1) : '/';
      setCurrentPath(hash);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    if (!window.location.hash) {
      window.location.hash = '/';
    }
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  // Render Admin routes
  if (currentPath === '/admin/login') {
    if (isAdminAuth) {
      return <AdminLayout onLogout={() => { db.setAuth(false); setIsAdminAuth(false); handleNavigate('/'); }} onNavigate={handleNavigate} />;
    }
    return <AdminLogin onLoginSuccess={() => setIsAdminAuth(true)} onNavigate={handleNavigate} />;
  }

  if (currentPath.startsWith('/admin')) {
    if (!isAdminAuth) {
      return <AdminLogin onLoginSuccess={() => setIsAdminAuth(true)} onNavigate={handleNavigate} />;
    }
    return <AdminLayout onLogout={() => { db.setAuth(false); setIsAdminAuth(false); handleNavigate('/'); }} onNavigate={handleNavigate} />;
  }

  // Render Project showcase pages
  if (currentPath === '/works/logo-and-graphics') {
    return (
      <div className="min-h-screen bg-[#0b0f19] text-white">
        <Navbar onNavigate={handleNavigate} currentPath={currentPath} />
        <LogoAndGraphicsPage onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </div>
    );
  }

  if (currentPath === '/works/digital-marketing') {
    return (
      <div className="min-h-screen bg-[#0b0f19] text-white">
        <Navbar onNavigate={handleNavigate} currentPath={currentPath} />
        <DigitalMarketingPage onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </div>
    );
  }

  if (currentPath === '/works/coding-education' || currentPath === '/works/creative-projects') {
    return (
      <div className="min-h-screen bg-[#0b0f19] text-white">
        <Navbar onNavigate={handleNavigate} currentPath={currentPath} />
        <OthersPage onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </div>
    );
  }

  if (currentPath === '/works/web-development') {
    return (
      <div className="min-h-screen bg-[#0b0f19] text-white">
        <Navbar onNavigate={handleNavigate} currentPath={currentPath} />
        <WebDevelopmentPage onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </div>
    );
  }

  // Render Homepage
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white selection:bg-indigo-500 selection:text-white">
      <Navbar onNavigate={handleNavigate} currentPath={currentPath} />
      <Hero onNavigate={handleNavigate} />
      <Marquee />
      <VisualGrid />
      <VoiceOfSatisfaction />
      <Statistics />
      <Services onNavigate={handleNavigate} />
      <FeaturedProjects onNavigate={handleNavigate} />
      <Testimonials />
      <ClientLogos />
      <CtaSection />
      <ContactSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
