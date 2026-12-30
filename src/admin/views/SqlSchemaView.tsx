import React from 'react';
import { Database, Copy, Check } from 'lucide-react';

export const SqlSchemaView: React.FC = () => {
  const [copied, setCopied] = React.useState(false);

  const sqlCode = `-- PART 9: SUPABASE DATABASE SCHEMA & RLS POLICIES
-- Run this SQL in your Supabase SQL Editor to provision all tables.

create table profiles (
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

create table site_settings (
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
  maintenance_mode boolean default false
);

create table statistics (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  display_order int default 0
);

create table services (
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

create table portfolio_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  full_description text not null,
  thumbnail text,
  display_order int default 0
);

create table portfolio_projects (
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

create table testimonials (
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

create table client_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image text not null,
  published boolean default true,
  display_order int default 0
);

create table navigation_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  display_order int default 0,
  published boolean default true
);

create table contact_messages (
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

-- Policies: Public read for published content
create policy "Public read profiles" on profiles for select using (true);
create policy "Public read settings" on site_settings for select using (true);
create policy "Public read statistics" on statistics for select using (true);
create policy "Public read services" on services for select using (true);
create policy "Public read categories" on portfolio_categories for select using (true);
create policy "Public read projects" on portfolio_projects for select using (true);
create policy "Public read testimonials" on testimonials for select using (true);
create policy "Public read client_logos" on client_logos for select using (true);
create policy "Public read navigation" on navigation_items for select using (true);

-- Contact messages insert for public
create policy "Public insert contact" on contact_messages for insert with check (true);

-- Admin full access policies (authenticated users)
create policy "Admin all profiles" on profiles for all using (auth.role() = 'authenticated');
create policy "Admin all settings" on site_settings for all using (auth.role() = 'authenticated');
create policy "Admin all statistics" on statistics for all using (auth.role() = 'authenticated');
create policy "Admin all services" on services for all using (auth.role() = 'authenticated');
create policy "Admin all categories" on portfolio_categories for all using (auth.role() = 'authenticated');
create policy "Admin all projects" on portfolio_projects for all using (auth.role() = 'authenticated');
create policy "Admin all testimonials" on testimonials for all using (auth.role() = 'authenticated');
create policy "Admin all client_logos" on client_logos for all using (auth.role() = 'authenticated');
create policy "Admin all navigation" on navigation_items for all using (auth.role() = 'authenticated');
create policy "Admin all contact" on contact_messages for all using (auth.role() = 'authenticated');
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Database & Supabase SQL Schema</h1>
          <p className="text-sm text-slate-400">Complete PostgreSQL schema and Row Level Security (RLS) policies for Supabase deployment.</p>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied to Clipboard!' : 'Copy SQL Schema'}</span>
        </button>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <pre className="text-xs text-slate-300 font-mono overflow-x-auto p-4 bg-slate-950 rounded-2xl border border-slate-800/80 leading-relaxed max-h-[600px] overflow-y-auto">
          {sqlCode}
        </pre>
      </div>
    </div>
  );
};
