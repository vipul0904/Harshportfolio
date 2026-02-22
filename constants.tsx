import { NavItem, Skill, Project, Experience } from './types';
import aksThumbnail from './src/assets/aks_thumbnail.svg';
import reelThumbnail from './src/assets/reel_thumbnail.jpg';
import truthLifeThumbnail from './src/assets/truth_life_thumbnail.jpg';
import themeRevealThumbnail from './src/assets/theme_reveal_thumbnail.jpg';
import reelInIgnusThumbnail from './src/assets/reel_in_ignus_thumbnail.jpg';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'Adobe Premiere Pro', level: 98, icon: 'fa-solid fa-film', category: 'software' },
  { name: 'After Effects', level: 90, icon: 'fa-solid fa-wand-magic-sparkles', category: 'software' },
  { name: 'DaVinci Resolve', level: 95, icon: 'fa-solid fa-palette', category: 'software' },
  { name: 'Final Cut Pro', level: 80, icon: 'fa-solid fa-scissors', category: 'software' },
  { name: 'Adobe Audition', level: 75, icon: 'fa-solid fa-music', category: 'software' },
  { name: 'Visual Storytelling', level: 95, icon: 'fa-solid fa-book-open', category: 'creative' },
  { name: 'Color Grading', level: 90, icon: 'fa-solid fa-eye-dropper', category: 'creative' },
  { name: 'Sound Design', level: 80, icon: 'fa-solid fa-wave-square', category: 'creative' },
];

// Placeholder for type safety if needed
export const PROJECTS: Project[] = [];

export const LONG_FORM_VIDEOS = [
  {
    title: 'Chewgood - India Film Project Submission',
    description: 'A short film created for the India Film Project. A story about choices and consequences.',
    image: 'https://img.youtube.com/vi/QMJ8J_m01N4/maxresdefault.jpg',
    duration: '08:45',
    link: 'https://youtu.be/QMJ8J_m01N4?si=qALziKEpIqX-4W18'
  },
  {
    title: 'Aks - Inter IIT 7th Rank',
    description: 'The film explores themes of self-reflection and inner conflict, portraying a character confronting his own fears and identity. Through symbolic visuals, intense performances, and immersive sound design, AKS delivers an emotionally powerful storytelling experience.',
    image: aksThumbnail,
    duration: '--:--',
    link: 'https://drive.google.com/file/d/13F4DRjRSeWPD0Y6AwKqQ7rumJEbtcYDh/view?usp=sharing'
  }
];

export const SHORT_FILMS = [
  { title: 'Slyder app outro', image: reelThumbnail, link: 'https://drive.google.com/file/d/1kwm1Wrddd18wnyLK8UNAHv906Z4T2dYE/view?usp=sharing' },
  { title: 'Truth Life - Motion graphics Video', image: truthLifeThumbnail, link: 'https://drive.google.com/file/d/1yTKdUQmREivr_1TIT3Jfelbx5gtX0ybh/view?usp=sharing' },
  { title: 'Theme Reveal Ignus', image: themeRevealThumbnail, link: 'https://drive.google.com/file/d/1J0kQrxPmGEOiZuqChDKe_FR0Kg12uqFb/view?usp=sharing' },
  { title: 'Reel in Ignus', image: reelInIgnusThumbnail, link: 'https://drive.google.com/file/d/1KbnmdlDdDEvsaUKKxwBNTD-SQ3AkcFqC/view?usp=sharing' }
];

export const SPONSORED_CAMPAIGNS = [];
export const COMMERCIALS = [];
export const EVENT_VIDEOS = [];

export const PARTNERS = [
  'Slyder'
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: 'Video Editing (DaVinci Resolve)',
    company: 'Professional Practice',
    period: '2+ Years',
    description: '2+ years of video editing in DaVinci Resolve',
    type: 'work',
  },
  {
    id: 2,
    role: 'Motion Graphics (After Effects)',
    company: 'Professional Practice',
    period: '1+ Year',
    description: '1+ year of experience in After Effects',
    type: 'work',
  },
  {
    id: 3,
    role: 'Ad Creation & Reel Editing',
    company: 'Slyder',
    period: 'Recent Projects',
    description: 'Worked with Slyder for ad creation and reel editing',
    type: 'work',
  },
  {
    id: 4,
    role: 'Reel Editing',
    company: 'College Fests',
    period: 'Event Coverage',
    description: 'Reel editing for fests in college',
    type: 'work',
  }
];