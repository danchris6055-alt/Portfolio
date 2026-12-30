import React, { useState } from 'react';
import { Save, CheckCircle2, Upload, User, Image as ImageIcon } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const ProfileManagerView: React.FC = () => {
  const [profile, setProfile] = useState(db.getProfile());
  const [saved, setSaved] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'heroImage' | 'profileImage') => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        setProfile({ ...profile, [field]: result });
      });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    db.saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Profile & About Manager</h1>
          <p className="text-sm text-slate-400">Manage Daniel Christopher's bio, title, portrait, and upload images directly from your device.</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile Updated Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Professional Title</label>
            <input
              type="text"
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Brand / Company</label>
            <input
              type="text"
              value={profile.brand}
              onChange={(e) => setProfile({ ...profile, brand: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Email Address</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Phone Number</label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">WhatsApp Number</label>
            <input
              type="text"
              value={profile.whatsapp}
              onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Biography</label>
          <textarea
            rows={4}
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        {/* Direct Image Uploads from Laptop/Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-slate-800">
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">
              Hero Picture (Upload from Device)
            </label>
            <div className="flex items-center gap-4">
              <img src={profile.heroImage} alt="Hero" className="w-20 h-24 rounded-xl object-cover border border-slate-800" />
              <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>Upload Hero Image</span>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'heroImage')} className="hidden" />
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">
              About Profile Picture (Upload from Device)
            </label>
            <div className="flex items-center gap-4">
              <img src={profile.profileImage} alt="Profile" className="w-20 h-24 rounded-xl object-cover border border-slate-800" />
              <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>Upload Profile Image</span>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'profileImage')} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer mt-6"
        >
          <Save className="w-4 h-4" />
          <span>Save Profile</span>
        </button>
      </form>
    </div>
  );
};
