export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon: string; // FontAwesome class
  category: 'software' | 'creative' | 'language' | 'soft';
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoLink?: string;
  repoLink?: string; // Can serve as "Watch Video" link
  category: 'editing' | 'motion' | 'color' | 'all';
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'education';
}