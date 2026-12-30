import React, { useState } from 'react';
import { Plus, Edit, Trash2, Upload, X } from 'lucide-react';
import { db, compressImageFile } from '../../services/db';

export const PortfolioManagerView: React.FC = () => {
  const [projects, setProjects] = useState(db.getProjects());
  const categories = db.getCategories();
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this project?')) {
      const fresh = db.getProjects();
      const updated = fresh.filter((p: any) => p.id !== id);
      db.saveProjects(updated);
      setProjects(updated);
    }
  };

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImageFile(file, (result) => {
        setEditingProject({ ...editingProject, thumbnail: result });
      });
    }
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file) => {
        compressImageFile(file, (result) => {
          setEditingProject((prev: any) => ({
            ...prev,
            gallery: [...(prev.gallery || []), result]
          }));
        });
      });
    }
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreating) {
      const newProj = {
        id: `proj-${Date.now()}`,
        ...editingProject,
        published: true,
        order: projects.length + 1
      };
      const updated = [newProj, ...projects];
      db.saveProjects(updated);
      setProjects(updated);
    } else {
      const updated = projects.map((p: any) => p.id === editingProject.id ? editingProject : p);
      db.saveProjects(updated);
      setProjects(updated);
    }
    setEditingProject(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-8 relative z-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Portfolio Manager</h1>
          <p className="text-sm text-slate-400">Manage project thumbnails and gallery images directly from your laptop or phone.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingProject({ title: '', client: '', categoryId: categories[0]?.id || '', description: '', thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80', gallery: [] });
            setIsCreating(true);
          }}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer relative z-20"
        >
          <Plus className="w-4 h-4 pointer-events-none" />
          <span className="pointer-events-none">Add New Project</span>
        </button>
      </div>

      {/* Edit / Create Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">{isCreating ? 'Add New Project' : 'Edit Project'}</h3>
              <button type="button" onClick={() => { setEditingProject(null); setIsCreating(false); }} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-6 h-6 pointer-events-none" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Project Title</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Client Name</label>
                  <input
                    type="text"
                    required
                    value={editingProject.client}
                    onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Category</label>
                <select
                  value={editingProject.categoryId}
                  onChange={(e) => setEditingProject({ ...editingProject, categoryId: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  {categories.map((c: any) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Description</label>
                <textarea
                  rows={3}
                  required
                  value={editingProject.description}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              {/* Thumbnail Upload from Device */}
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">Project Thumbnail (Upload from Device)</label>
                <div className="flex items-center gap-4">
                  {editingProject.thumbnail && (
                    <img src={editingProject.thumbnail} alt="Thumb" className="w-24 h-16 rounded-xl object-cover border border-slate-800" />
                  )}
                  <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-indigo-400 pointer-events-none" />
                    <span className="pointer-events-none">Upload Thumbnail Image</span>
                    <input type="file" accept="image/*" onChange={handleThumbnailUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Gallery Images Upload from Device */}
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400">Project Gallery Images (Upload multiple from Device)</label>
                <div className="flex flex-wrap gap-3 mb-2">
                  {editingProject.gallery?.map((img: string, idx: number) => (
                    <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-800 group">
                      <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          const newGallery = editingProject.gallery.filter((_: any, i: number) => i !== idx);
                          setEditingProject({ ...editingProject, gallery: newGallery });
                        }}
                        className="absolute inset-0 bg-rose-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <label className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer transition-colors w-fit">
                  <Upload className="w-4 h-4 text-indigo-400 pointer-events-none" />
                  <span className="pointer-events-none">Add Gallery Images</span>
                  <input type="file" accept="image/*" multiple onChange={handleGalleryUpload} className="hidden" />
                </label>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setEditingProject(null); setIsCreating(false); }}
                  className="px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-sm hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  {isCreating ? 'Create Project' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {projects.map((proj: any) => (
          <div key={proj.id} className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl flex flex-col justify-between">
            <div className="relative aspect-[16/10]">
              <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-indigo-400 border border-slate-800">
                {proj.client}
              </div>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white">{proj.title}</h3>
              <p className="text-slate-400 text-sm line-clamp-2">{proj.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 relative z-20">
                <button
                  type="button"
                  onClick={() => { setEditingProject(proj); setIsCreating(false); }}
                  className="relative z-30 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-semibold cursor-pointer"
                >
                  <Edit className="w-3.5 h-3.5 pointer-events-none" />
                  <span className="pointer-events-none">Edit</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleDelete(e, proj.id)}
                  className="relative z-30 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold border border-rose-500/20 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 pointer-events-none" />
                  <span className="pointer-events-none">Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
