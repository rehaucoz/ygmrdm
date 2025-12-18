import { CaseStudy, Cornerstone, Stat } from './types';

export const NAV_ITEMS = [
  { label: 'WHO WE ARE', href: '#who-we-are' },
  { label: 'CASES', href: '#cases' },
  { label: 'EDGE', href: '#edge' },
  { label: 'CONTACT', href: '#footer' },
];

export const STATS: Stat[] = [
  { value: '#1', label: "Turkey's Leading Group" },
  { value: '10', label: 'Years Experience' },
  { value: '100+', label: 'Employees' },
  { value: '1000+', label: 'Talent & Influencer' },
  { value: '10000+', label: 'Projects' },
];

export const CORNERSTONES: Cornerstone[] = [
  {
    title: 'CULTURE',
    tagline: 'from reach to relevance',
    description: 'We understand where the brand intersects with existing social and cultural currents. Our job is not to give a brand an artificial sheen, but to seamlessly integrate it into conversations people already trust.',
    icon: 'globe',
    services: [
      'Influencer Strategy',
      'Creative Content Marketing',
      'Trend Intelligence',
      'Platform Expertise',
      'Micro & Nano & UGC Mapping Vetting'
    ]
  },
  {
    title: 'COMMUNITY',
    tagline: 'from engagement to belonging',
    description: 'We view creators not as distribution channels, but as cultural partners. We ensure the brand’s story is adopted and shared by the right communities, making it their own.',
    icon: 'users',
    services: [
      'Social Media Management',
      'Corporate Communications',
      'Crisis Communication',
      'Event Planning'
    ]
  },
  {
    title: 'CONTEXT',
    tagline: 'from content to context',
    description: 'Content built for the internet demands speed, authenticity, and contextual fit over forced perfection. We translate the brand message into a natural, credible, and shareable language.',
    icon: 'zap',
    services: [
      'Multi-Platform Creative Development',
      'Social & Digital Concepts',
      'Content Production',
      'Livestreaming & Broadcasting Strategy'
    ]
  },
  {
    title: 'CURIOSITY',
    tagline: 'from data to discovery',
    description: 'We rely on real-time cultural signals—not guesswork—to determine where, when, and how a brand should speak. This means that timing is the new targeting.',
    icon: 'search',
    services: [
      'Data-Driven Talent Selection',
      'Audience & Content Insights',
      'Partnership History Tracking',
      'Global Influencer Discovery',
      'Brand Safety Analysis',
      'Affiliate & Commerce Analytics'
    ]
  },
];

export const CASES: CaseStudy[] = [
  {
    id: 'canva',
    client: 'Canva',
    category: 'Global to Local Data-Driven Campaign',
    metric: '+120%',
    metricLabel: 'Increase in Active Users',
    description: '46M+ Organic Reach through localized influencer activations.',
    image: 'https://picsum.photos/seed/canva/800/600',
    // Using generic mixkit stock video links as placeholders
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-working-on-laptop-in-cafe-41761-large.mp4' 
  },
  {
    id: 'mondelez',
    client: 'Mondelēz',
    category: 'Award-Winning In-Game Integration',
    metric: '3.5M',
    metricLabel: 'Views',
    description: '74K Watch Hours - Olips seamlessly integrated into Turkey’s most-watched in-game narrative.',
    image: 'https://picsum.photos/seed/mondelez/800/600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-playing-on-a-computer-keyboard-43407-large.mp4'
  },
  {
    id: 'apple',
    client: 'Apple',
    category: 'Launch Campaign',
    metric: '+55%',
    metricLabel: 'View-to-Conversion Uplift',
    description: 'Measured across campaign landing pages and direct-product funnels.',
    image: 'https://picsum.photos/seed/apple/800/600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-holding-a-smartphone-in-the-street-at-night-41315-large.mp4'
  },
  {
    id: 'beymen',
    client: 'Beymen',
    category: 'TikTok Always-On Content',
    metric: '+62%',
    metricLabel: 'Engagement Rate Increase',
    description: 'With product-driven storytelling and creator-led moments.',
    image: 'https://picsum.photos/seed/beymen/800/600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-recording-a-video-with-her-smartphone-41443-large.mp4'
  },
  {
    id: 'samsung',
    client: 'Samsung',
    category: 'In-Game Integration',
    metric: '11K+',
    metricLabel: 'Live Views',
    description: '2K+ Participants in a counter-strike tournament integration.',
    image: 'https://picsum.photos/seed/samsung/800/600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-gamer-playing-video-games-41759-large.mp4'
  },
  {
    id: 'toyota',
    client: 'Toyota',
    category: 'Fatih Altayli Collab',
    metric: '970K+',
    metricLabel: 'View',
    description: '12K+ Engagement on a high-production interview piece.',
    image: 'https://picsum.photos/seed/toyota/800/600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-car-traveling-on-a-highway-at-sunset-41680-large.mp4'
  }
];

export const CLIENTS = [
  "CocaCola", "Fanta", "IKEA", "Tencent", "Beymen", "Migros", "Tuborg", "RedBull", "Vivo",
  "Sprite", "Damla", "Oppo", "Garanti BBVA", "MediaMarkt", "Nvidia", "Doritos", "Huawei",
  "McDonalds", "Canva", "Blade", "Amazon", "Disney+", "Samsung", "Vodafone", "Beko"
];