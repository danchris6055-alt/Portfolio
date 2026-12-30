import React from 'react';
import { ArrowUpRight, Mail, Sparkles, Compass, CheckCircle2 } from 'lucide-react';
import { db } from '../services/db';

interface HeroProps {
  onNavigate: (path: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const profile = db.getProfile();
  const settings = db.getSettings();

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-[#0b0f19] via-[#0f172a] to-[#0b0f19]">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            
            {/* Small Introduction badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-semibold tracking-wide w-fit shadow-inner">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>Hi, I'm {profile.name}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              {settings.heroHeadline || "I help brands elevate their product with my creative solutions"}
            </h1>

            {/* Supporting Description */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed">
              {settings.heroDescription}
            </p>

            {/* Action Buttons & Email */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:bg-indigo-500 hover:scale-105 transition-all cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 px-6 py-4 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 font-semibold text-base hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all shadow-lg"
              >
                <Mail className="w-5 h-5 text-indigo-400" />
                <span>{profile.email}</span>
              </a>
            </div>

            {/* Trust highlights */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/80 mt-4">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">5+</div>
                <div className="text-xs sm:text-sm text-slate-400">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">40+</div>
                <div className="text-xs sm:text-sm text-slate-400">Satisfied Clients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">90+</div>
                <div className="text-xs sm:text-sm text-slate-400">Projects Delivered</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Portrait & Creative Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-600 opacity-30 blur-xl" />

              {/* Image Container */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900 aspect-[4/5]">
                <img
                  src={profile.heroImage}
                  alt={profile.name}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-80" />
                
                {/* Floating Badge Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm sm:text-base">{profile.title}</div>
                    <div className="text-xs text-indigo-400 font-medium flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{profile.brand}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
