import React, { useState } from 'react';
import { Save, CheckCircle2, Plus, Trash2, Upload } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const VisualGridView: React.FC = () => {
  const [visualGrid, setVisualGrid] = useState(db.getVisualGrid());
  const [saved, setSaved] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        const newImages = visualGrid.images.map((img: any) => img.id === id ? { ...img, url: result } : img);
        const updated = { ...visualGrid, images: newImages };
        setVisualGrid(updated);
        db.saveVisualGrid(updated);
      });
    }
  };

  const handleAddNewImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        const newItem = {
          id: `vg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          url: result,
          title: "New Creative Asset",
          span: "col-span-1"
        };
        const updated = { ...visualGrid, images: [...visualGrid.images, newItem] };
        setVisualGrid(updated);
        db.saveVisualGrid(updated);
      });
    }
  };

  const handleDeleteImage = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Delete this image from the visual grid?')) {
      const newImages = visualGrid.images.filter((img: any) => img.id !== id);
      const updated = { ...visualGrid, images: newImages };
      setVisualGrid(updated);
      db.saveVisualGrid(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    db.saveVisualGrid(visualGrid);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Visual Grid & Composition</h1>
          <p className="text-sm text-slate-400">Edit headlines and upload, replace, or add new images directly from your laptop or phone.</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Section Badge</label>
            <input
              type="text"
              value={visualGrid.badge}
              onChange={(e) => setVisualGrid({ ...visualGrid, badge: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Main Headline</label>
            <input
              type="text"
              value={visualGrid.headline}
              onChange={(e) => setVisualGrid({ ...visualGrid, headline: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-6 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Grid Images ({visualGrid.images.length})</h3>
            <label className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs cursor-pointer transition-colors">
              <Plus className="w-4 h-4" />
              <span>Add New Image from Device</span>
              <input type="file" accept="image/*" onChange={handleAddNewImage} className="hidden" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visualGrid.images.map((img: any, index: number) => {
              const imageId = img.id || `vg-fallback-${index}`;
              return (
                <div key={imageId} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                  <div className="flex items-center gap-4">
                    <img src={img.url} alt={img.title} className="w-24 h-20 rounded-xl object-cover border border-slate-800 shrink-0" />
                    <div className="flex-1 space-y-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1">Image Title</label>
                        <input
                          type="text"
                          value={img.title}
                          onChange={(e) => {
                            const newImages = visualGrid.images.map((item: any) => item.id === imageId ? { ...item, title: e.target.value } : item);
                            setVisualGrid({ ...visualGrid, images: newImages });
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Replace Image</span>
                          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, imageId)} className="hidden" />
                        </label>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteImage(e, imageId)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Save Visual Grid</span>
        </button>
      </form>
    </div>
  );
};
