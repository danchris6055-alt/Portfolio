import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { db } from '../services/db';

interface NavbarProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPath }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navItems, setNavItems] = useState(db.getNavItems());
  const settings = db.getSettings();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (url: string) => {
    setMobileMenuOpen(false);
    if (url.startsWith('/#')) {
      const elementId = url.replace('/#', '');
      if (currentPath !== '/') {
        onNavigate('/');
        setTimeout(() => {
          document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onNavigate(url);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0b0f19]/90 backdrop-blur-md py-4 border-b border-slate-800 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('/')}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          {settings.siteLogo ? (
            <img src={settings.siteLogo} alt="Logo" className="w-10 h-10 rounded-xl object-cover shadow-lg" />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
              DC
            </div>
          )}
          <div>
            <span className="font-bold text-lg tracking-tight text-white block group-hover:text-indigo-400 transition-colors">
              Daniel Christopher
            </span>
            <span className="text-xs text-indigo-400 font-medium tracking-wider uppercase block">
              Creative Director
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.filter(item => item.published).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.url)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          
          <button
            onClick={() => handleNavClick('/#contact')}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-105 transition-all cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-slate-800 text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0b0f19]/95 backdrop-blur-xl border-b border-slate-800 p-6 flex flex-col gap-4 md:hidden shadow-2xl animate-fadeIn">
          {navItems.filter(item => item.published).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.url)}
              className="text-left text-lg font-medium text-slate-200 hover:text-indigo-400 py-2 border-b border-slate-800/50 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('/#contact')}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/30 mt-2"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
