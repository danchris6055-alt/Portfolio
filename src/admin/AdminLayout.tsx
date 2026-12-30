import React, { useState } from 'react';
import { 
  LayoutDashboard, Layers, User, Briefcase, Award, Star, 
  MessageSquare, Settings, Shield, LogOut, ArrowUpRight, 
  Database, FileText, Globe, Sparkles, Menu, X 
} from 'lucide-react';
import { db } from '../services/db';

import { OverviewView } from './views/OverviewView';
import { HomepageEditorView } from './views/HomepageEditorView';
import { ProfileManagerView } from './views/ProfileManagerView';
import { PortfolioManagerView } from './views/PortfolioManagerView';
import { ServicesManagerView } from './views/ServicesManagerView';
import { TestimonialsManagerView } from './views/TestimonialsManagerView';
import { StatisticsManagerView } from './views/StatisticsManagerView';
import { ContactMessagesView } from './views/ContactMessagesView';
import { SecurityManagerView } from './views/SecurityManagerView';
import { SqlSchemaView } from './views/SqlSchemaView';
import { SettingsManagerView } from './views/SettingsManagerView';
import { VisualGridView } from './views/VisualGridView';
import { SocialManagerView } from './views/SocialManagerView';

interface AdminLayoutProps {
  onLogout: () => void;
  onNavigate: (path: string) => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onLogout, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const profile = db.getProfile();
  const unreadCount = db.getContactMessages().filter((m: any) => !m.read).length;

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'homepage', label: 'Homepage Editor', icon: <Layers className="w-5 h-5" /> },
    { id: 'visualgrid', label: 'Visual Grid / Composition', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'profile', label: 'About / Profile', icon: <User className="w-5 h-5" /> },
    { id: 'services', label: 'Services Manager', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'portfolio', label: 'Portfolio Manager', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'testimonials', label: 'Testimonials', icon: <Star className="w-5 h-5" /> },
    { id: 'statistics', label: 'Statistics', icon: <Award className="w-5 h-5" /> },
    { id: 'socials', label: 'Social Media Manager', icon: <Globe className="w-5 h-5" /> },
    { id: 'messages', label: 'Contact Messages', icon: <MessageSquare className="w-5 h-5" />, badge: unreadCount },
    { id: 'settings', label: 'Website Settings & Logo', icon: <Settings className="w-5 h-5" /> },
    { id: 'security', label: 'Password & Security', icon: <Shield className="w-5 h-5" /> },
    { id: 'database', label: 'SQL & Database', icon: <Database className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'homepage': return <HomepageEditorView />;
      case 'visualgrid': return <VisualGridView />;
      case 'profile': return <ProfileManagerView />;
      case 'services': return <ServicesManagerView />;
      case 'portfolio': return <PortfolioManagerView />;
      case 'testimonials': return <TestimonialsManagerView />;
      case 'statistics': return <StatisticsManagerView />;
      case 'socials': return <SocialManagerView />;
      case 'messages': return <ContactMessagesView />;
      case 'settings': return <SettingsManagerView />;
      case 'security': return <SecurityManagerView />;
      case 'database': return <SqlSchemaView />;
      default: return <OverviewView onNavigateTab={setActiveTab} onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white flex">
      
      {/* Sidebar for Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-600/30">
              DC
            </div>
            <div>
              <span className="font-bold text-white block text-sm">Daniel Christopher</span>
              <span className="text-[11px] text-indigo-400 font-semibold uppercase tracking-wider">Admin Portal</span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {item.badge ? (
                <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[11px] font-bold">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-slate-950 text-slate-300 hover:text-white hover:bg-slate-800 font-semibold text-sm transition-colors cursor-pointer"
          >
            <Globe className="w-5 h-5 text-indigo-400" />
            <span>View Live Website</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 font-semibold text-sm transition-colors cursor-pointer border border-rose-500/20"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-[#0b0f19]/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl bg-slate-800 text-white">
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">
                {profile.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-white font-bold text-sm block">{profile.name}</span>
                <span className="text-xs text-indigo-400">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>

    </div>
  );
};
