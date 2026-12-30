import React from 'react';
import { db } from '../services/db';

export const Marquee: React.FC = () => {
  const settings = db.getSettings();
  const text = settings.marqueeText || "CREATIVE AGENCY • BRANDING EXPERT • DIGITAL MARKETER • WEB DEVELOPER •";

  return (
    <div className="py-8 bg-indigo-600 text-white overflow-hidden relative shadow-2xl rotate-[-1deg] scale-[1.02] my-6">
      <div className="animate-marquee flex whitespace-nowrap items-center font-extrabold tracking-widest text-xl sm:text-2xl uppercase">
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
      </div>
    </div>
  );
};
