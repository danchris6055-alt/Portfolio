import React from 'react';
import { FolderKanban, Layers, MessageSquare, Star, Users, ArrowUpRight, ShieldCheck, Database } from 'lucide-react';
import { db } from '../../services/db';

interface OverviewProps {
  onNavigateTab: (tab: string) => void;
  onNavigate: (path: string) => void;
}

export const OverviewView: React.FC<OverviewProps> = ({ onNavigateTab, onNavigate }) => {
  const projects = db.getProjects();
  const services = db.getServices();
  const testimonials = db.getTestimonials();
  const messages = db.getContactMessages();
  const unreadMessages = messages.filter((m: any) => !m.read).length;
  const profile = db.getProfile();

  const statsCards = [
    { label: 'Total Projects', value: projects.length, icon: <FolderKanban className="w-6 h-6 text-indigo-400" />, tab: 'portfolio' },
    { label: 'Published Services', value: services.filter((s: any) => s.published).length, icon: <Layers className="w-6 h-6 text-violet-400" />, tab: 'services' },
    { label: 'Testimonials', value: testimonials.length, icon: <Star className="w-6 h-6 text-amber-400" />, tab: 'testimonials' },
    { label: 'Contact Messages', value: messages.length, unread: unreadMessages, icon: <MessageSquare className="w-6 h-6 text-emerald-400" />, tab: 'messages' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure Admin Session Active</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Welcome Back, {profile.name}!</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your professional portfolio content, projects, services, and client messages.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <span>View Live Website</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => onNavigateTab(card.tab)}
            className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl hover:border-indigo-500/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              {card.unread ? (
                <span className="px-2.5 py-1 rounded-full bg-rose-500 text-white text-xs font-bold animate-pulse">
                  {card.unread} New
                </span>
              ) : null}
            </div>
            <div className="text-3xl font-extrabold text-white mb-1">{card.value}</div>
            <div className="text-sm font-medium text-slate-400">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-6">Quick Management Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <button onClick={() => onNavigateTab('portfolio')} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition-all cursor-pointer">
            <FolderKanban className="w-5 h-5 text-indigo-400 mb-2" />
            <span className="text-white font-semibold text-sm block">Add / Edit Projects</span>
          </button>
          <button onClick={() => onNavigateTab('homepage')} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition-all cursor-pointer">
            <Layers className="w-5 h-5 text-violet-400 mb-2" />
            <span className="text-white font-semibold text-sm block">Edit Homepage</span>
          </button>
          <button onClick={() => onNavigateTab('profile')} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition-all cursor-pointer">
            <Users className="w-5 h-5 text-amber-400 mb-2" />
            <span className="text-white font-semibold text-sm block">Edit Profile</span>
          </button>
          <button onClick={() => onNavigateTab('testimonials')} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition-all cursor-pointer">
            <Star className="w-5 h-5 text-emerald-400 mb-2" />
            <span className="text-white font-semibold text-sm block">Testimonials</span>
          </button>
          <button onClick={() => onNavigateTab('messages')} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition-all cursor-pointer">
            <MessageSquare className="w-5 h-5 text-cyan-400 mb-2" />
            <span className="text-white font-semibold text-sm block">View Messages</span>
          </button>
          <button onClick={() => onNavigateTab('database')} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 text-left transition-all cursor-pointer">
            <Database className="w-5 h-5 text-rose-400 mb-2" />
            <span className="text-white font-semibold text-sm block">SQL Schema & DB</span>
          </button>
        </div>
      </div>
    </div>
  );
};
