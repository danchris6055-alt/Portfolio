import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { db } from '../services/db';

interface FeaturedProjectsProps {
  onNavigate: (path: string) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onNavigate }) => {
  const categories = db.getCategories();

  const getRouteForCategory = (slug: string) => {
    return `/works/${slug}`;
  };

  return (
    <section id="portfolio" className="py-24 bg-[#0f172a] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Showcasing my creative and impactful projects
          </h2>
          <p className="text-lg text-slate-300">
            Explore my work to see the transformative power of creative solutions and envision what we can accomplish together.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat: any) => (
            <div
              key={cat.id}
              onClick={() => onNavigate(getRouteForCategory(cat.slug))}
              className="group relative rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-900 cursor-pointer shadow-2xl hover:border-indigo-500 transition-all duration-500 flex flex-col justify-between aspect-[16/10]"
            >
              {/* Thumbnail Image */}
              <img
                src={cat.thumbnail}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              {/* Top Badge */}
              <div className="relative z-10 p-8 flex justify-between items-start">
                <span className="px-3.5 py-1 rounded-full bg-indigo-600/90 text-white text-xs font-semibold uppercase tracking-wider shadow-lg">
                  Category
                </span>
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-indigo-600 transition-colors">
                  <ArrowUpRight className="w-6 h-6 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 p-8 pt-0">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base line-clamp-2 max-w-xl">
                  {cat.shortDescription}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
