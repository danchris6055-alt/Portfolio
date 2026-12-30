import React from 'react';
import { Sparkles } from 'lucide-react';
import { db } from '../services/db';

export const VisualGrid: React.FC = () => {
  const visualGrid = db.getVisualGrid();
  const images = visualGrid.images || [];

  return (
    <section className="py-20 bg-[#0b0f19]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{visualGrid.badge || "Visual Composition"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {visualGrid.headline || "Where Imagination Meets Strategy to Impactful Results"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 min-h-[400px]">
          {images.map((img: any, idx: number) => (
            <div 
              key={img.id || idx} 
              className={`relative rounded-3xl overflow-hidden group shadow-2xl border border-slate-800 bg-slate-900 aspect-[4/3] sm:aspect-auto ${idx === 0 ? 'sm:col-span-2 sm:row-span-2' : 'sm:col-span-1'}`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[250px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold block mb-1">Featured Asset</span>
                <h3 className="text-xl font-bold text-white">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
