import React from 'react';
import { Star, CheckCircle, Award } from 'lucide-react';
import { db } from '../services/db';

export const VoiceOfSatisfaction: React.FC = () => {
  const profile = db.getProfile();

  return (
    <section id="about" className="py-24 bg-[#0f172a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700 shadow-2xl aspect-[4/5] bg-slate-900">
              <img
                src={profile.profileImage}
                alt={profile.name}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
              
              {/* Rating badge */}
              <div className="absolute top-6 left-6 px-4 py-2.5 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800 flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-white text-xs font-bold">5.0 Star Rating</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide w-fit">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>About Me</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              I take pride in building lasting partnerships and delivering solutions that exceed expectations.
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed">
              {profile.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">{profile.name}</h4>
                  <p className="text-slate-400 text-xs mt-0.5">{profile.title}</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">{profile.brand}</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Global Standards</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
