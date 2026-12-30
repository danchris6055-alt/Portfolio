import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { db } from '../services/db';

export const CtaSection: React.FC = () => {
  const settings = db.getSettings();

  return (
    <section className="py-24 bg-[#0b0f19] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 via-violet-900/10 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10 text-center">
        <div className="p-12 sm:p-16 rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
          
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Let's Build Together</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 max-w-2xl mx-auto">
            {settings.ctaHeading || "Ready to elevate your digital presence?"}
          </h2>

          <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto">
            {settings.ctaDescription}
          </p>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:scale-105 transition-transform cursor-pointer"
          >
            <span>{settings.ctaButtonText || "Get Started"}</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
