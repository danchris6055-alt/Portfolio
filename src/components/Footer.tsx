import React from 'react';
import { ArrowUpRight, Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import { db } from '../services/db';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const profile = db.getProfile();
  const settings = db.getSettings();
  const socials = db.getSocials();

  return (
    <footer className="bg-[#0b0f19] border-t border-slate-800 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                DC
              </div>
              <div>
                <span className="font-bold text-lg text-white block">
                  {profile.name}
                </span>
                <span className="text-xs text-indigo-400 uppercase font-semibold">
                  {profile.title}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {settings.footerText}
            </p>

            <div className="flex items-center gap-3">
              {socials.map((soc: any) => (
                <a 
                  key={soc.id} 
                  href={soc.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors overflow-hidden"
                  title={soc.platform}
                >
                  {soc.iconImage ? (
                    <img src={soc.iconImage} alt={soc.platform} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs font-bold">{soc.platform.substring(0, 2).toUpperCase()}</span>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => onNavigate('/')} className="hover:text-white transition-colors cursor-pointer">Home</button></li>
              <li><button onClick={() => { onNavigate('/'); setTimeout(() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'}), 100); }} className="hover:text-white transition-colors cursor-pointer">About</button></li>
              <li><button onClick={() => { onNavigate('/'); setTimeout(() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'}), 100); }} className="hover:text-white transition-colors cursor-pointer">Services</button></li>
              <li><button onClick={() => { onNavigate('/'); setTimeout(() => document.getElementById('portfolio')?.scrollIntoView({behavior: 'smooth'}), 100); }} className="hover:text-white transition-colors cursor-pointer">Portfolio</button></li>
              <li><button onClick={() => { onNavigate('/'); setTimeout(() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'}), 100); }} className="hover:text-white transition-colors cursor-pointer">Contact</button></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase">Portfolio Works</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => onNavigate('/works/logo-and-graphics')} className="hover:text-white transition-colors cursor-pointer">Logo & Graphics</button></li>
              <li><button onClick={() => onNavigate('/works/digital-marketing')} className="hover:text-white transition-colors cursor-pointer">Digital Marketing</button></li>
              <li><button onClick={() => onNavigate('/works/coding-education')} className="hover:text-white transition-colors cursor-pointer">Coding Education</button></li>
              <li><button onClick={() => onNavigate('/works/web-development')} className="hover:text-white transition-colors cursor-pointer">Web Development</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="text-slate-500">Powered by Digital Creatives • Professional Portfolio & CMS</p>
        </div>
      </div>
    </footer>
  );
};
