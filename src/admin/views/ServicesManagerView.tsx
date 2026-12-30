import React, { useState } from 'react';
import { Plus, Edit, Trash2, CheckCircle2, Upload, X } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const ServicesManagerView: React.FC = () => {
  const [services, setServices] = useState(db.getServices());
  const [editingService, setEditingService] = useState<any | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleToggle = (id: string) => {
    const updated = services.map((s: any) => s.id === id ? { ...s, published: !s.published } : s);
    db.saveServices(updated);
    setServices(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        setEditingService({ ...editingService, image: result });
      });
    }
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreating) {
      const newSvc = {
        id: `service-${Date.now()}`,
        number: `0${services.length + 1}`,
        ...editingService,
        published: true,
        order: services.length + 1
      };
      const updated = [...services, newSvc];
      db.saveServices(updated);
      setServices(updated);
    } else {
      const updated = services.map((s: any) => s.id === editingService.id ? editingService : s);
      db.saveServices(updated);
      setServices(updated);
    }
    setEditingService(null);
    setIsCreating(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Delete this service?')) {
      const fresh = db.getServices();
      const updated = fresh.filter((s: any) => s.id !== id);
      db.saveServices(updated);
      setServices(updated);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Services Manager</h1>
          <p className="text-sm text-slate-400">Fully edit core offerings, descriptions, features, and upload service images from your device.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingService({ title: '', description: '', icon: 'Palette', features: ['Custom Design', 'Brand Strategy'], image: '' });
            setIsCreating(true);
          }}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Services Updated Successfully!</span>
        </div>
      )}

      {/* Edit / Create Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">{isCreating ? 'Add Service' : 'Edit Service'}</h3>
              <button type="button" onClick={() => { setEditingService(null); setIsCreating(false); }} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Service Title</label>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Description</label>
                <textarea
                  rows={3}
                  required
                  value={editingService.description}
                  onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Features (comma separated)</label>
                <input
                  type="text"
                  value={Array.isArray(editingService.features) ? editingService.features.join(', ') : editingService.features}
                  onChange={(e) => setEditingService({ ...editingService, features: e.target.value.split(',').map((s: string) => s.trim()) })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">Service Image (Upload from Device)</label>
                <div className="flex items-center gap-4">
                  {editingService.image && (
                    <img src={editingService.image} alt="Service" className="w-20 h-16 rounded-xl object-cover border border-slate-800" />
                  )}
                  <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-indigo-400" />
                    <span>Upload Service Image</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setEditingService(null); setIsCreating(false); }}
                  className="px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-sm hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  {isCreating ? 'Create Service' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {services.map((service: any) => (
          <div key={service.id} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-6">
              <span className="text-3xl font-extrabold text-indigo-400">{service.number}</span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm max-w-2xl mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features?.map((f: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-slate-950 text-indigo-300 text-xs border border-slate-800">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => { setEditingService(service); setIsCreating(false); }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold cursor-pointer"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleToggle(service.id)}
                className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors cursor-pointer ${service.published ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}
              >
                {service.published ? 'Published' : 'Hidden'}
              </button>
              <button
                type="button"
                onClick={(e) => handleDelete(e, service.id)}
                className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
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
