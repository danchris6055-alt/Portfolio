import React from 'react';
import { Database, Copy, Check, CloudUpload, AlertCircle } from 'lucide-react';
import { pushLocalToSupabase } from '../../services/db';

export const SqlSchemaView: React.FC = () => {
  const [copied, setCopied] = React.useState(false);
  const [pushing, setPushing] = React.useState(false);
  const [pushResult, setPushResult] = React.useState<{success?: boolean; error?: string} | null>(null);

  const sqlCode = `-- SUPABASE DATABASE SCHEMA & RLS POLICIES FOR DANIEL CHRISTOPHER PORTFOLIO
-- Run this SQL in your Supabase SQL Editor to provision all tables.

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  brand text not null,
  bio text not null,
  email text not null,
  phone text not null,
  whatsapp text not null,
  location text not null,
  hero_image text,
  profile_image text,
  socials jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text not null,
  tagline text not null,
  marquee_text text not null,
  hero_headline text not null,
  hero_description text not null,
  cta_heading text not null,
  cta_description text not null,
  cta_button_text text not null,
  footer_text text not null,
  primary_color text not null,
  maintenance_mode boolean default false,
  site_logo text,
  favicon text
);

create table if not exists statistics (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  display_order int default 0
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  number text not null,
  title text not null,
  description text not null,
  icon text not null,
  image text,
  features text[],
  published boolean default true,
  display_order int default 0
);

create table if not exists portfolio_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  full_description text not null,
  thumbnail text,
  display_order int default 0
);

create table if not exists portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references portfolio_categories(id) on delete cascade,
  title text not null,
  client text not null,
  description text not null,
  thumbnail text,
  gallery text[],
  featured boolean default false,
  published boolean default true,
  display_order int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null,
  designation text not null,
  testimonial text not null,
  rating int default 5,
  avatar text,
  published boolean default true,
  display_order int default 0
);

create table if not exists client_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image text not null,
  published boolean default true,
  display_order int default 0
);

create table if not exists navigation_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  display_order int default 0,
  published boolean default true
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text,
  service text not null,
  budget text not null,
  message text not null,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists visual_grid (
  id uuid primary key default gen_random_uuid(),
  badge text not null,
  headline text not null,
  images jsonb not null
);

create table if not exists socials (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  icon_image text
);

-- Row Level Security (RLS) Enable
alter table profiles enable row level security;
alter table site_settings enable row level security;
alter table statistics enable row level security;
alter table services enable row level security;
alter table portfolio_categories enable row level security;
alter table portfolio_projects enable row level security;
alter table testimonials enable row level security;
alter table client_logos enable row level security;
alter table navigation_items enable row level security;
alter table contact_messages enable row level security;
alter table visual_grid enable row level security;
alter table socials enable row level security;

-- Policies: Public read for published content
drop policy if exists "Public read profiles" on profiles;
create policy "Public read profiles" on profiles for select using (true);
drop policy if exists "Public read settings" on site_settings;
create policy "Public read settings" on site_settings for select using (true);
drop policy if exists "Public read statistics" on statistics;
create policy "Public read statistics" on statistics for select using (true);
drop policy if exists "Public read services" on services;
create policy "Public read services" on services for select using (true);
drop policy if exists "Public read categories" on portfolio_categories;
create policy "Public read categories" on portfolio_categories for select using (true);
drop policy if exists "Public read projects" on portfolio_projects;
create policy "Public read projects" on portfolio_projects for select using (true);
drop policy if exists "Public read testimonials" on testimonials;
create policy "Public read testimonials" on testimonials for select using (true);
drop policy if exists "Public read client_logos" on client_logos;
create policy "Public read client_logos" on client_logos for select using (true);
drop policy if exists "Public read navigation" on navigation_items;
create policy "Public read navigation" on navigation_items for select using (true);
drop policy if exists "Public read visual_grid" on visual_grid;
create policy "Public read visual_grid" on visual_grid for select using (true);
drop policy if exists "Public read socials" on socials;
create policy "Public read socials" on socials for select using (true);

drop policy if exists "Public insert contact" on contact_messages;
create policy "Public insert contact" on contact_messages for insert with check (true);

drop policy if exists "Admin all profiles" on profiles;
create policy "Admin all profiles" on profiles for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all settings" on site_settings;
create policy "Admin all settings" on site_settings for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all statistics" on statistics;
create policy "Admin all statistics" on statistics for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all services" on services;
create policy "Admin all services" on services for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all categories" on portfolio_categories;
create policy "Admin all categories" on portfolio_categories for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all projects" on portfolio_projects;
create policy "Admin all projects" on portfolio_projects for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all testimonials" on testimonials;
create policy "Admin all testimonials" on testimonials for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all client_logos" on client_logos;
create policy "Admin all client_logos" on client_logos for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all navigation" on navigation_items;
create policy "Admin all navigation" on navigation_items for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all contact" on contact_messages;
create policy "Admin all contact" on contact_messages for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all visual_grid" on visual_grid;
create policy "Admin all visual_grid" on visual_grid for all using (auth.role() = 'authenticated');
drop policy if exists "Admin all socials" on socials;
create policy "Admin all socials" on socials for all using (auth.role() = 'authenticated');
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePushToCloud = async () => {
    setPushing(true);
    setPushResult(null);
    const res = await pushLocalToSupabase();
    setPushing(false);
    setPushResult(res);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Database & Supabase Cloud Sync</h1>
          <p className="text-sm text-slate-400">Push all your local edits and uploaded images to Supabase so your Vercel deployment reflects them immediately.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={handlePushToCloud}
            disabled={pushing}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            <CloudUpload className="w-4 h-4" />
            <span>{pushing ? 'Syncing to Supabase...' : 'Push Local Edits & Images to Supabase'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied SQL!' : 'Copy SQL Schema'}</span>
          </button>
        </div>
      </div>

      {pushResult && (
        <div className={`p-4 rounded-2xl border text-sm flex items-center gap-3 ${pushResult.success ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-rose-500/20 border-rose-500/40 text-rose-300'}`}>
          {pushResult.success ? <Check className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-rose-400" />}
          <span>{pushResult.success ? 'Successfully pushed all local edits and images to your Supabase database! Your Vercel site will now display them.' : `Sync failed: ${pushResult.error}`}</span>
        </div>
      )}

      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <pre className="text-xs text-slate-300 font-mono overflow-x-auto p-4 bg-slate-950 rounded-2xl border border-slate-800/80 leading-relaxed max-h-[500px] overflow-y-auto">
          {sqlCode}
        </pre>
      </div>
    </div>
  );
};
