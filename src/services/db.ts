import { createClient } from '@supabase/supabase-js';

// Supabase client initialization
let rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://rbkquxxqjruihopcarqw.supabase.co';
rawSupabaseUrl = rawSupabaseUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJia3F1eHhxanJ1aWhvcGNhcnF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2MTcyNjcsImV4cCI6MjExNDE5MzI2N30.bzlLx0OoRta5UedT-aG74dEf8TFADJcvF75EfhukSRY';

export const supabase = rawSupabaseUrl && supabaseAnonKey 
  ? createClient(rawSupabaseUrl, supabaseAnonKey) 
  : null;

// Initial Seed Data for Daniel Christopher Portfolio
export const INITIAL_PROFILE = {
  name: "Daniel Christopher",
  title: "STEM Coach & Creative Director",
  brand: "Founder - Digital Creatives",
  bio: "I am a STEM professional coach with over 5 years of experience in branding, graphics design, and digital marketing. I specialize in crafting compelling designs, building strong brand identities, and executing digital campaigns that enhance visibility, drive engagement, and boost sales.",
  email: "danchris6055@gmail.com",
  phone: "+234 810 000 0000",
  whatsapp: "+2348100000000",
  location: "Nigeria / United States (Remote)",
  heroImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
  profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  socials: {
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    behance: "https://behance.net",
    github: "https://github.com"
  }
};

export const INITIAL_SETTINGS = {
  siteName: "Daniel Christopher | Creative Portfolio",
  tagline: "Where Imagination Meets Strategy",
  marqueeText: "CREATIVE AGENCY • BRANDING EXPERT • DIGITAL MARKETER • WEB DEVELOPER •",
  heroHeadline: "I help brands elevate their product with my creative solutions",
  heroDescription: "Crafting exceptional digital identities, high-converting marketing campaigns, and stunning web platforms.",
  ctaHeading: "Ready to elevate your digital presence?",
  ctaDescription: "Let's collaborate to bring your vision to life with distinction and impact.",
  ctaButtonText: "Get Started",
  footerText: "Empowering brands through cutting-edge design, STEM coaching, and strategic digital solutions.",
  primaryColor: "#4f46e5",
  maintenanceMode: false,
  siteLogo: "",
  favicon: ""
};

export const INITIAL_STATISTICS = [
  { id: '1', label: "Years of Experience", value: "5+", order: 1 },
  { id: '2', label: "Satisfied Clients", value: "40+", order: 2 },
  { id: '3', label: "Projects Delivered", value: "90+", order: 3 },
  { id: '4', label: "Global Reach (Countries)", value: "10+", order: 4 }
];

export const INITIAL_SERVICES = [
  {
    id: 'service-1',
    number: "01",
    title: "LOGO & GRAPHICS DESIGNS",
    description: "We create stunning, memorable visuals that bring your brand to life. From unique logos to eye-catching social media graphics, flyers, and complete brand identity kits.",
    icon: "Palette",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    features: [
      "Custom Logo Design",
      "Brand Identity Creation",
      "Social Media Graphics",
      "Posts, Stories and Banners",
      "Business Cards & Stationery",
      "Flyers, Brochures and Posters",
      "Brand Guidelines",
      "Visual Identity Kits"
    ],
    published: true,
    order: 1
  },
  {
    id: 'service-2',
    number: "02",
    title: "DIGITAL MARKETING",
    description: "See how I help brands grow online with strategies that drive visibility, engagement, and sales. From social media management to ads, SEO, and email campaigns.",
    icon: "TrendingUp",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    features: [
      "Social Media Management",
      "Content Creation & Strategy",
      "Facebook & Instagram Advertising",
      "Google Ads Management",
      "Influencer Marketing Campaigns",
      "Online Brand Promotion",
      "Conversion Rate Optimization",
      "Email Marketing Funnels"
    ],
    published: true,
    order: 2
  },
  {
    id: 'service-3',
    number: "03",
    title: "WEB DEVELOPMENT",
    description: "My designs combine beauty, responsiveness, and engagement to deliver websites that don't just look great, they perform exceptionally.",
    icon: "Code",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    features: [
      "Business Website Design",
      "Webflow & WordPress Development",
      "E-commerce Store Setup (Shopify & WooCommerce)",
      "Landing Pages & Sales Funnels",
      "High-Performance Optimization",
      "Mobile-First Responsive Design",
      "Custom React & Web Apps",
      "Ongoing Maintenance & Support"
    ],
    published: true,
    order: 3
  }
];

export const INITIAL_SOCIALS = [
  { id: 'soc-1', platform: 'Twitter', url: 'https://twitter.com', iconImage: '' },
  { id: 'soc-2', platform: 'LinkedIn', url: 'https://linkedin.com', iconImage: '' },
  { id: 'soc-3', platform: 'Instagram', url: 'https://instagram.com', iconImage: '' },
  { id: 'soc-4', platform: 'GitHub', url: 'https://github.com', iconImage: '' }
];

export const INITIAL_VISUAL_GRID = {
  badge: "Visual Composition",
  headline: "Where Imagination Meets Strategy to Impactful Results",
  images: [
    {
      id: 'vg-1',
      url: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80",
      title: "Brand Identity & Logo Design",
      span: "col-span-1 sm:col-span-2 row-span-2"
    },
    {
      id: 'vg-2',
      url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      title: "Digital Marketing Campaigns",
      span: "col-span-1 row-span-1"
    },
    {
      id: 'vg-3',
      url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
      title: "Web Development Platforms",
      span: "col-span-1 row-span-1"
    }
  ]
};

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-logo',
    slug: 'logo-and-graphics',
    title: 'Logo and Graphics',
    shortDescription: 'Stunning branding projects that bring your brand to life with unique identity kits.',
    fullDescription: 'Some stunning branding projects I did for my clients. It was an incredible experience bringing their vision to life. Each project was delivered on time, and my clients were not only satisfied but proud of the results.',
    thumbnail: '/src/assets/images/regenerated_image_1797647896629.jpg',
    order: 1
  },
  {
    id: 'cat-marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Brand-focused digital solutions driving visibility, engagement, and measurable growth.',
    fullDescription: 'I bring over 4 years of my expertise in delivering brand-focused digital solutions. Over the years, I have had the privilege of working with several companies in the United States and in Nigeria, helping them build strong brand identities and achieve remarkable business growth.',
    thumbnail: '/src/assets/images/regenerated_image_1797647897992.jpg',
    order: 2
  },
  {
    id: 'cat-others',
    slug: 'coding-education',
    title: 'Coding Education',
    shortDescription: 'STEM professional coaching, programming tutorials, and interactive coding education solutions.',
    fullDescription: 'As a STEM professional coach with over 5 years of experience, I provide comprehensive coding education, programming training, and mentorship to help students and professionals master software engineering and technology skills.',
    thumbnail: '/src/assets/images/regenerated_image_1798578690225.png',
    order: 3
  },
  {
    id: 'cat-web',
    slug: 'web-development',
    title: 'Web Development',
    shortDescription: 'Modern, responsive, high-performing websites and e-commerce platforms.',
    fullDescription: "My designs combine beauty, responsiveness, and engagement to deliver websites that don't just look great, they perform exceptionally. From smooth navigation to eye-catching layouts, I ensure every project exceeds expectations.",
    thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=80',
    order: 4
  }
];

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    categoryId: 'cat-logo',
    title: 'Aura Luxe Brand Identity',
    client: 'Aura Luxe Cosmetics',
    description: 'Complete brand identity overhaul including minimalist logo, typography system, and luxury packaging design.',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    order: 1
  },
  {
    id: 'proj-2',
    categoryId: 'cat-logo',
    title: 'Apex Fitness Visual Suite',
    client: 'Apex Global Gyms',
    description: 'Dynamic brand visuals, social media kit, and promotional flyers for a fast-growing fitness chain.',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    order: 2
  },
  {
    id: 'proj-3',
    categoryId: 'cat-marketing',
    title: 'TechPulse Growth Campaign',
    client: 'TechPulse USA',
    description: 'Targeted Facebook and Google ads campaign that generated over 300% ROI and 50k+ qualified leads in 3 months.',
    thumbnail: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    order: 3
  },
  {
    id: 'proj-4',
    categoryId: 'cat-marketing',
    title: 'Savvy Shopper Social Funnel',
    client: 'Savvy Retail Nigeria',
    description: 'Comprehensive Instagram and TikTok marketing strategy with viral influencer collaborations and high-conversion post assets.',
    thumbnail: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efec07?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1432888622747-4eb9a8efec07?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    published: true,
    order: 4
  },
  {
    id: 'proj-5',
    categoryId: 'cat-others',
    title: 'Motion Reel & 3D Assets',
    client: 'Multiple Creative Studios',
    description: 'High-impact motion graphics and 3D product renders created using Adobe After Effects and Blender.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    order: 5
  },
  {
    id: 'proj-6',
    categoryId: 'cat-web',
    title: 'Nova SaaS Webflow Platform',
    client: 'NovaCloud Technologies',
    description: 'Sleek, lightning-fast Webflow corporate website with custom CMS architecture and interactive animations.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    order: 6
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Michael Sterling',
    company: 'Sterling Global Ventures',
    designation: 'CEO & Founder',
    testimonial: 'Daniel transformed our entire brand identity and digital marketing strategy. Our sales increased by over 140% within two quarters. Absolute master of his craft!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    published: true,
    order: 1
  },
  {
    id: 'test-2',
    name: 'Dr. Amina Bello',
    company: 'EdTech Africa',
    designation: 'Managing Director',
    testimonial: 'Working with Daniel Christopher was a revelation. His combination of STEM analytical thinking and top-tier creative design delivered beyond all expectations.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    published: true,
    order: 2
  },
  {
    id: 'test-3',
    name: 'Sarah Jenkins',
    company: 'Luxe Interiors US',
    designation: 'Head of Marketing',
    testimonial: 'The website and social campaigns Daniel built for us are world-class. Professional, prompt, and exceptionally talented.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    published: true,
    order: 3
  }
];

export const INITIAL_CLIENT_LOGOS = [
  { id: 'logo-1', name: 'Aura Luxe', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80', published: true, order: 1 },
  { id: 'logo-2', name: 'TechPulse', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=200&q=80', published: true, order: 2 },
  { id: 'logo-3', name: 'Apex Fitness', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=200&q=80', published: true, order: 3 },
  { id: 'logo-4', name: 'NovaCloud', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=200&q=80', published: true, order: 4 },
  { id: 'logo-5', name: 'Savvy Retail', image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efec07?auto=format&fit=crop&w=200&q=80', published: true, order: 5 }
];

export const INITIAL_NAV_ITEMS = [
  { id: 'nav-1', label: 'Home', url: '/', order: 1, published: true },
  { id: 'nav-2', label: 'About', url: '/#about', order: 2, published: true },
  { id: 'nav-3', label: 'Services', url: '/#services', order: 3, published: true },
  { id: 'nav-4', label: 'Portfolio', url: '/#portfolio', order: 4, published: true },
  { id: 'nav-5', label: 'Contact', url: '/#contact', order: 5, published: true }
];

export const INITIAL_CONTACT_MESSAGES = [
  {
    id: 'msg-1',
    fullName: 'David Miller',
    email: 'david.miller@example.com',
    company: 'Apex Solutions',
    service: 'Web Development',
    budget: '$5,000 - $10,000',
    message: 'We need a complete redesign of our corporate web platform and customer portal.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    read: false
  }
];

// Helper to get / set from localStorage with fallback to initial data
function getStorage<T>(key: string, initialValue: T): T {
  try {
    const item = localStorage.getItem(`dc_portfolio_${key}`);
    return item ? JSON.parse(item) : initialValue;
  } catch (e) {
    console.error(e);
    return initialValue;
  }
}

function setStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`dc_portfolio_${key}`, JSON.stringify(value));
  } catch (e) {
    console.error(e);
    alert('Storage limit exceeded. Please use a slightly smaller image file or compress it.');
  }
}

export function compressImageFile(file: File, callback: (result: string) => void, maxWidth = 600, quality = 0.7) {
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      callback(dataUrl);
    };
    img.src = event.target?.result as string;
  };
  reader.readAsDataURL(file);
}

// Background sync with Supabase tables if connected
export async function syncWithSupabase() {
  if (!supabase) return;
  try {
    const { data: profileData } = await supabase.from('profiles').select('*').limit(1).maybeSingle();
    if (profileData) setStorage('profile', profileData);

    const { data: settingsData } = await supabase.from('site_settings').select('*').limit(1).maybeSingle();
    if (settingsData) setStorage('settings', settingsData);

    const { data: projData } = await supabase.from('portfolio_projects').select('*');
    if (projData && projData.length > 0) setStorage('projects', projData);

    const { data: svcData } = await supabase.from('services').select('*');
    if (svcData && svcData.length > 0) setStorage('services', svcData);

    const { data: testData } = await supabase.from('testimonials').select('*');
    if (testData && testData.length > 0) setStorage('testimonials', testData);

    const { data: catData } = await supabase.from('portfolio_categories').select('*');
    if (catData && catData.length > 0) setStorage('categories', catData);

    const { data: statData } = await supabase.from('statistics').select('*');
    if (statData && statData.length > 0) setStorage('statistics', statData);

    const { data: logoData } = await supabase.from('client_logos').select('*');
    if (logoData && logoData.length > 0) setStorage('client_logos', logoData);

    const { data: vgData } = await supabase.from('visual_grid').select('*').limit(1).maybeSingle();
    if (vgData) setStorage('visual_grid', vgData);

    const { data: socData } = await supabase.from('socials').select('*');
    if (socData && socData.length > 0) setStorage('socials', socData);
  } catch (e) {
    console.log('Supabase sync notice:', e);
  }
}

export async function pushLocalToSupabase() {
  if (!supabase) return { success: false, error: 'Supabase not connected' };
  try {
    const profile = getStorage('profile', INITIAL_PROFILE);
    await supabase.from('profiles').upsert(profile);

    const settings = getStorage('settings', INITIAL_SETTINGS);
    await supabase.from('site_settings').upsert(settings);

    const projects = getStorage('projects', INITIAL_PROJECTS);
    if (projects.length) await supabase.from('portfolio_projects').upsert(projects);

    const services = getStorage('services', INITIAL_SERVICES);
    if (services.length) await supabase.from('services').upsert(services);

    const testimonials = getStorage('testimonials', INITIAL_TESTIMONIALS);
    if (testimonials.length) await supabase.from('testimonials').upsert(testimonials);

    const categories = getStorage('categories', INITIAL_CATEGORIES);
    if (categories.length) await supabase.from('portfolio_categories').upsert(categories);

    const statistics = getStorage('statistics', INITIAL_STATISTICS);
    if (statistics.length) await supabase.from('statistics').upsert(statistics);

    const clientLogos = getStorage('client_logos', INITIAL_CLIENT_LOGOS);
    if (clientLogos.length) await supabase.from('client_logos').upsert(clientLogos);

    const visualGrid = getStorage('visual_grid', INITIAL_VISUAL_GRID);
    await supabase.from('visual_grid').upsert(visualGrid);

    const socials = getStorage('socials', INITIAL_SOCIALS);
    if (socials.length) await supabase.from('socials').upsert(socials);

    return { success: true };
  } catch (err: any) {
    console.error('Push to Supabase error:', err);
    return { success: false, error: err.message };
  }
}

// Run initial sync on load
syncWithSupabase();

export const db = {
  getProfile: () => getStorage('profile', INITIAL_PROFILE),
  saveProfile: async (data: any) => {
    setStorage('profile', data);
    if (supabase) {
      try {
        await supabase.from('profiles').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getSettings: () => getStorage('settings', INITIAL_SETTINGS),
  saveSettings: async (data: any) => {
    setStorage('settings', data);
    if (supabase) {
      try {
        await supabase.from('site_settings').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getStatistics: () => getStorage('statistics', INITIAL_STATISTICS),
  saveStatistics: async (data: any) => {
    setStorage('statistics', data);
    if (supabase) {
      try {
        await supabase.from('statistics').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getServices: () => getStorage('services', INITIAL_SERVICES),
  saveServices: async (data: any) => {
    setStorage('services', data);
    if (supabase) {
      try {
        await supabase.from('services').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getCategories: () => getStorage('categories', INITIAL_CATEGORIES),
  saveCategories: async (data: any) => {
    setStorage('categories', data);
    if (supabase) {
      try {
        await supabase.from('portfolio_categories').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getProjects: () => getStorage('projects', INITIAL_PROJECTS),
  saveProjects: async (data: any) => {
    setStorage('projects', data);
    if (supabase) {
      try {
        await supabase.from('portfolio_projects').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getTestimonials: () => getStorage('testimonials', INITIAL_TESTIMONIALS),
  saveTestimonials: async (data: any) => {
    setStorage('testimonials', data);
    if (supabase) {
      try {
        await supabase.from('testimonials').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getClientLogos: () => getStorage('client_logos', INITIAL_CLIENT_LOGOS),
  saveClientLogos: async (data: any) => {
    setStorage('client_logos', data);
    if (supabase) {
      try {
        await supabase.from('client_logos').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getNavItems: () => getStorage('nav_items', INITIAL_NAV_ITEMS),
  saveNavItems: async (data: any) => {
    setStorage('nav_items', data);
    if (supabase) {
      try {
        await supabase.from('navigation_items').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getContactMessages: () => getStorage('contact_messages', INITIAL_CONTACT_MESSAGES),
  saveContactMessages: async (data: any) => {
    setStorage('contact_messages', data);
    if (supabase) {
      try {
        await supabase.from('contact_messages').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getVisualGrid: () => {
    const data = getStorage('visual_grid', INITIAL_VISUAL_GRID);
    if (data && data.images && data.images.length > 3) {
      data.images = data.images.slice(0, 3);
      setStorage('visual_grid', data);
    }
    return data;
  },
  saveVisualGrid: async (data: any) => {
    setStorage('visual_grid', data);
    if (supabase) {
      try {
        await supabase.from('visual_grid').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  getSocials: () => getStorage('socials', INITIAL_SOCIALS),
  saveSocials: async (data: any) => {
    setStorage('socials', data);
    if (supabase) {
      try {
        await supabase.from('socials').upsert(data);
      } catch (e) { console.error(e); }
    }
  },

  // Admin authentication check
  checkAuth: () => {
    return localStorage.getItem('dc_admin_authenticated') === 'true';
  },
  setAuth: (isAuth: boolean) => {
    localStorage.setItem('dc_admin_authenticated', isAuth ? 'true' : 'false');
  },

  // Password management (initial password DANCHRIS605)
  getPasswordHash: () => {
    return localStorage.getItem('dc_admin_pass') || 'DANCHRIS605';
  },
  setPasswordHash: (newPass: string) => {
    localStorage.setItem('dc_admin_pass', newPass);
  },

  // Reset to default
  resetAll: () => {
    localStorage.clear();
    window.location.reload();
  }
};
