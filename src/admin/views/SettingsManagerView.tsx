import React, { useState } from 'react';
import { Save, CheckCircle2, Upload, Globe } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const SettingsManagerView: React.FC = () => {
  const [settings, setSettings] = useState(db.getSettings());
  const [saved, setSaved] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        setSettings({ ...settings, siteLogo: result });
      }, 200, 0.9);
    }
  };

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
          <h1 className="text-2xl font-bold text-white">Website Settings & Logo</h1>
          <p className="text-sm text-slate-400">Upload your custom logo icon image directly from your laptop or phone.</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        
        {/* Logo Icon Upload */}
        <div className="space-y-4 pb-6 border-b border-slate-800">
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">
            Custom Logo Icon Image (Upload from Laptop / Phone)
          </label>
          <div className="flex items-center gap-6">
            {settings.siteLogo ? (
              <img src={settings.siteLogo} alt="Site Logo" className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-lg" />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                DC
              </div>
            )}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs cursor-pointer transition-colors w-fit">
                <Upload className="w-4 h-4" />
                <span>Upload Logo Image</span>
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
              {settings.siteLogo && (
                <button
                  type="button"
                  onClick={() => setSettings({ ...settings, siteLogo: '' })}
                  className="text-xs text-rose-400 hover:text-rose-300 text-left font-medium"
                >
                  Remove custom logo (revert to default DC text)
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Website Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Save Settings</span>
        </button>
      </form>
    </div>
  );
};
