import React, { useState } from 'react';
import { Plus, Edit, Trash2, Star, Upload, X, CheckCircle2 } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const TestimonialsManagerView: React.FC = () => {
  const [testimonials, setTestimonials] = useState(db.getTestimonials());
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        setEditingItem({ ...editingItem, avatar: result });
      });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreating) {
      const newItem = {
        id: `test-${Date.now()}`,
        ...editingItem,
        published: true,
        order: testimonials.length + 1
      };
      const updated = [newItem, ...testimonials];
      db.saveTestimonials(updated);
      setTestimonials(updated);
    } else {
      const updated = testimonials.map((t: any) => t.id === editingItem.id ? editingItem : t);
      db.saveTestimonials(updated);
      setTestimonials(updated);
    }
    setEditingItem(null);
    setIsCreating(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Delete testimonial?')) {
      const fresh = db.getTestimonials();
      const updated = fresh.filter((t: any) => t.id !== id);
      db.saveTestimonials(updated);
      setTestimonials(updated);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Testimonials Manager</h1>
          <p className="text-sm text-slate-400">Fully edit client testimonials and update client avatars directly from your laptop or phone.</p>
        </div>
        <button
          onClick={() => {
            setEditingItem({
              name: '',
              company: '',
              designation: '',
              testimonial: '',
              rating: 5,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
            });
            setIsCreating(true);
          }}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Testimonials Updated Successfully!</span>
        </div>
      )}

      {/* Edit / Create Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">{isCreating ? 'Add Testimonial' : 'Edit Testimonial'}</h3>
              <button onClick={() => { setEditingItem(null); setIsCreating(false); }} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Client Name</label>
                  <input
                    type="text"
                    required
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Company</label>
                  <input
                    type="text"
                    required
                    value={editingItem.company}
                    onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Designation</label>
                  <input
                    type="text"
                    required
                    value={editingItem.designation}
                    onChange={(e) => setEditingItem({ ...editingItem, designation: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Testimonial Message</label>
                <textarea
                  rows={4}
                  required
                  value={editingItem.testimonial}
                  onChange={(e) => setEditingItem({ ...editingItem, testimonial: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Rating (1-5)</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={editingItem.rating}
                  onChange={(e) => setEditingItem({ ...editingItem, rating: parseInt(e.target.value) || 5 })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">Client Photograph (Upload from Device)</label>
                <div className="flex items-center gap-4">
                  <img src={editingItem.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border border-slate-800" />
                  <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-indigo-400" />
                    <span>Upload New Photo</span>
                    <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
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
                  {isCreating ? 'Create Testimonial' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t: any) => (
          <div key={t.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex text-amber-400 mb-4">
                {[...Array(t.rating || 5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
              </div>
              <p className="text-slate-300 italic text-sm mb-6">"{t.testimonial}"</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-xs text-indigo-400">{t.company}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 relative z-20">
                <button
                  type="button"
                  onClick={() => { setEditingItem(t); setIsCreating(false); }}
                  className="p-2 rounded-xl bg-slate-800 text-indigo-300 hover:bg-slate-700 cursor-pointer relative z-30"
                  title="Edit Testimonial"
                >
                  <Edit className="w-4 h-4 pointer-events-none" />
                </button>
                <button
                  type="button"
                  onClick={(e) => handleDelete(e, t.id)}
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer relative z-30"
                  title="Delete Testimonial"
                >
                  <Trash2 className="w-4 h-4 pointer-events-none" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
