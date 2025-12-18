export interface CaseStudy {
  id: string;
  client: string;
  category: string;
  metric: string;
  metricLabel: string;
  description: string;
  image: string;
  videoUrl?: string; // Optional video reference
}

export interface Stat {
  value: string;
  label: string;
}

export interface Cornerstone {
  title: string;
  tagline: string;
  description: string;
  icon: string;
  services: string[];
}

export interface NavItem {
  label: string;
  href: string;
}