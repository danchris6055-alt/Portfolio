import React from 'react';
import { db } from '../services/db';

export const ClientLogos: React.FC = () => {
  const logos = db.getClientLogos().filter((l: any) => l.published);

  if (logos.length === 0) return null;

  return (
    <section className="py-16 bg-[#0f172a] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-8">
          Trusted by design teams at
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-75">
          {logos.map((logo: any) => (
            <div key={logo.id} className="flex items-center gap-2 group cursor-pointer">
              <span className="text-xl font-extrabold text-slate-300 group-hover:text-white transition-colors">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
