import React from 'react';
import { Palette, TrendingUp, Code, CheckCircle, ArrowUpRight } from 'lucide-react';
import { db } from '../services/db';

interface ServicesProps {
  onNavigate: (path: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const services = db.getServices();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Palette': return <Palette className="w-6 h-6 text-indigo-400" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-indigo-400" />;
      default: return <Code className="w-6 h-6 text-indigo-400" />;
    }
  };

  const getRouteForService = (title: string) => {
    if (title.includes('LOGO')) return '/works/logo-and-graphics';
    if (title.includes('MARKETING')) return '/works/digital-marketing';
    return '/works/web-development';
  };

  return (
    <section id="services" className="py-24 bg-[#0b0f19] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide mb-4">
            <span>Core Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            I can help improve your digital presence with distinction
          </h2>
          <p className="text-lg text-slate-300">
            Immerse in boundless creativity. Below is a quick overview of my main technical skill set, I can use to ignite your digital vision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.filter((s: any) => s.published).map((service: any) => (
            <div
              key={service.id}
              className="rounded-3xl bg-slate-900/90 border border-slate-800 p-8 flex flex-col justify-between hover:border-indigo-500/50 transition-all duration-300 shadow-2xl group"
            >
              <div>
                {/* Header: Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-extrabold text-indigo-400/80 tracking-tighter">
                    {service.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(service.icon)}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2.5 mb-8 border-t border-slate-800 pt-6">
                  {service.features?.map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onNavigate(getRouteForService(service.title))}
                className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white font-semibold text-sm transition-colors cursor-pointer group/btn"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
