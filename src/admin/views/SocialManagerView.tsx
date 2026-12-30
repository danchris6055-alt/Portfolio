import React, { useState } from 'react';
import { Save, CheckCircle2, Plus, Trash2, Upload, Share2 } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const SocialManagerView: React.FC = () => {
  const [socials, setSocials] = useState(db.getSocials());
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        setEditingItem({ ...editingItem, iconImage: result });
      }, 100, 0.9);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (isCreating) {
      const newItem = {
        id: `soc-${Date.now()}`,
        ...editingItem
      };
      updated = [...socials, newItem];
    } else {
      updated = socials.map((s: any) => s.id === editingItem.id ? editingItem : s);
    }
    db.saveSocials(updated);
    setSocials(updated);
    setEditingItem(null);
    setIsCreating(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Delete this social link?')) {
      const fresh = db.getSocials();
      const updated = fresh.filter((s: any) => s.id !== id);
      db.saveSocials(updated);
      setSocials(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Social Media Manager</h1>
          <p className="text-sm text-slate-400">Manage social links, editable URLs, and upload custom social icon images directly from your device.</p>
        </div>
        <button
          onClick={() => {
            setEditingItem({ platform: '', url: 'https://', iconImage: '' });
            setIsCreating(true);
          }}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Social Link</span>
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Social Links Updated Successfully!</span>
        </div>
      )}

      {/* Edit / Create Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">{isCreating ? 'Add Social Link' : 'Edit Social Link'}</h3>

            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Platform Name</label>
                <input
                  type="text"
                  required
                  value={editingItem.platform}
                  onChange={(e) => setEditingItem({ ...editingItem, platform: e.target.value })}
                  placeholder="e.g. Twitter, LinkedIn, Instagram"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Social Link URL</label>
                <input
                  type="url"
                  required
                  value={editingItem.url}
                  onChange={(e) => setEditingItem({ ...editingItem, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">Custom Icon Image (Upload from Device)</label>
                <div className="flex items-center gap-4">
                  {editingItem.iconImage ? (
                    <img src={editingItem.iconImage} alt="Icon" className="w-12 h-12 rounded-xl object-cover border border-slate-800" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 font-bold text-sm">
                      {editingItem.platform ? editingItem.platform.substring(0, 2).toUpperCase() : 'IC'}
                    </div>
                  )}
                  <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-indigo-400" />
                    <span>Upload Icon Image</span>
                    <input type="file" accept="image/*" onChange={handleIconUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setEditingItem(null); setIsCreating(false); }}
                  className="px-6 py-3 rounded-xl bg-slate-800 text-white text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30"
                >
                  {isCreating ? 'Add Social' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Socials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {socials.map((soc: any) => (
          <div key={soc.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden shrink-0">
                {soc.iconImage ? (
                  <img src={soc.iconImage} alt={soc.platform} className="w-full h-full object-cover" />
                ) : (
                  <Share2 className="w-5 h-5 text-indigo-400" />
                )}
              </div>
              <div>
                <h4 className="text-white font-bold text-base">{soc.platform}</h4>
                <a href={soc.url} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 hover:underline truncate max-w-xs block">
                  {soc.url}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => { setEditingItem(soc); setIsCreating(false); }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={(e) => handleDelete(e, soc.id)}
                className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
