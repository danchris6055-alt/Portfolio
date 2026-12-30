import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { db } from '../../services/db';

export const HomepageEditorView: React.FC = () => {
  const [settings, setSettings] = useState(db.getSettings());
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    db.saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Homepage Editor</h1>
          <p className="text-sm text-slate-400">Manage headline, marquee text, CTA, and editorial content.</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Changes Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
            Main Hero Headline
          </label>
          <input
            type="text"
            value={settings.heroHeadline}
            onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
            Hero Description
          </label>
          <textarea
            rows={3}
            value={settings.heroDescription}
            onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
            Creative Marquee Text
          </label>
          <input
            type="text"
            value={settings.marqueeText}
            onChange={(e) => setSettings({ ...settings, marqueeText: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
              CTA Heading
            </label>
            <input
              type="text"
              value={settings.ctaHeading}
              onChange={(e) => setSettings({ ...settings, ctaHeading: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
              CTA Button Text
            </label>
            <input
              type="text"
              value={settings.ctaButtonText}
              onChange={(e) => setSettings({ ...settings, ctaButtonText: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
            CTA Description
          </label>
          <textarea
            rows={2}
            value={settings.ctaDescription}
            onChange={(e) => setSettings({ ...settings, ctaDescription: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
            Footer Text
          </label>
          <input
            type="text"
            value={settings.footerText}
            onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Save Homepage Settings</span>
        </button>
      </form>
    </div>
  );
};
