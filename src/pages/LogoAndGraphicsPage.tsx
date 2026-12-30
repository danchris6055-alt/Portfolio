import React from 'react';
import { ArrowLeft, Sparkles, ExternalLink } from 'lucide-react';
import { db } from '../services/db';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const LogoAndGraphicsPage: React.FC<PageProps> = ({ onNavigate }) => {
  const categories = db.getCategories();
  const cat = categories.find((c: any) => c.slug === 'logo-and-graphics') || categories[0];
  const allProjects = db.getProjects();
  const projects = allProjects.filter((p: any) => p.categoryId === cat.id && p.published);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Back Button */}
        <button
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PROJECTS • Logo and Graphics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            {cat.title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
            {cat.fullDescription}
          </p>
        </div>

        {/* Opening Featured Image */}
        <div className="rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl mb-16 aspect-[16/9] bg-slate-900">
          <img src={cat.thumbnail} alt={cat.title} className="w-full h-full object-cover" />
        </div>

        {/* Project Gallery Items */}
        <div className="space-y-20">
          {projects.map((proj: any, idx: number) => (
            <div key={proj.id} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900 aspect-[16/10]">
                <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="lg:col-span-5 flex flex-col gap-6">
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">Client: {proj.client}</span>
                <h3 className="text-3xl font-bold text-white">{proj.title}</h3>
                <p className="text-slate-300 leading-relaxed">{proj.description}</p>
                {proj.gallery && proj.gallery.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 pt-4">
                    {proj.gallery.map((img: string, i: number) => (
                      <div key={i} className="rounded-xl overflow-hidden aspect-square border border-slate-800">
                        <img src={img} alt="gallery" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
