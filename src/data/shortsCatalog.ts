export type ShortCategory =
  | 'general'
  | 'curiosities'
  | 'sports'
  | 'science'
  | 'motor'
  | 'reality'
  | 'animals'
  | 'cooking'
  | 'humor'
  | 'cinema';

export interface ShortItem {
  id: string;
  youtubeId: string;
  title: string;
  category: ShortCategory;
  subtag: string;
  durationSec: number;
}

export const CATEGORIES_ORDER: readonly ShortCategory[] = [
  'general',
  'curiosities',
  'sports',
  'science',
  'motor',
  'reality',
  'animals',
  'cooking',
  'humor',
  'cinema',
] as const;

export const SHORTS_CATALOG: readonly ShortItem[] = [
  // General
  {
    id: 'gen-01',
    youtubeId: 'jNQXAC9IVRw',
    title: 'Me at the Zoo — First YouTube Clip in History',
    category: 'general',
    subtag: 'Archive',
    durationSec: 19,
  },
  {
    id: 'gen-02',
    youtubeId: 'M7lc1UVf-VE',
    title: 'YouTube Embedded Player Timing & Controls Demo',
    category: 'general',
    subtag: 'Showcase',
    durationSec: 28,
  },
  {
    id: 'gen-03',
    youtubeId: 'LXb3EKWsInQ',
    title: 'Costa Rica Ultra Crisp Nature Horizons Reel',
    category: 'general',
    subtag: 'Visuals',
    durationSec: 45,
  },
  {
    id: 'gen-04',
    youtubeId: 'tgbNymZ7vqY',
    title: 'Classic Ensemble Musical Quick Cut',
    category: 'general',
    subtag: 'Variety',
    durationSec: 48,
  },

  // Curiosities
  {
    id: 'cur-01',
    youtubeId: 'hFZFjoX2cGg',
    title: 'Backyard Obstacle Course Engineering Curiosity',
    category: 'curiosities',
    subtag: 'Engineering',
    durationSec: 56,
  },
  {
    id: 'cur-02',
    youtubeId: '21X5lGlDOfg',
    title: 'Live Orbital Horizon View From Space Station',
    category: 'curiosities',
    subtag: 'Space',
    durationSec: 50,
  },
  {
    id: 'cur-03',
    youtubeId: 'uD4izuDMUQA',
    title: 'Cosmic Scale Timelapse Into Deep Time',
    category: 'curiosities',
    subtag: 'Scale',
    durationSec: 58,
  },
  {
    id: 'cur-04',
    youtubeId: 'pS-z-tS8tX0',
    title: 'Optical Reflection Symmetry Explained Fast',
    category: 'curiosities',
    subtag: 'Optics',
    durationSec: 46,
  },

  // Sports
  {
    id: 'spo-01',
    youtubeId: 'wDchsz8nmbo',
    title: 'Precision Trick Shots & Momentum Physics',
    category: 'sports',
    subtag: 'Precision',
    durationSec: 45,
  },
  {
    id: 'spo-02',
    youtubeId: '3AtDnEC4zak',
    title: 'Track Sprint Start Mechanics Breakdown',
    category: 'sports',
    subtag: 'Athletics',
    durationSec: 52,
  },
  {
    id: 'spo-03',
    youtubeId: 'bTqVqk7FSmY',
    title: 'Ocean Barrel Surf Ride Slow Motion POV',
    category: 'sports',
    subtag: 'Surfing',
    durationSec: 42,
  },
  {
    id: 'spo-04',
    youtubeId: '1La4QzGeaaQ',
    title: 'Alpine Ridge Mountain Bike Descent Line',
    category: 'sports',
    subtag: 'MTB',
    durationSec: 50,
  },

  // Science & History
  {
    id: 'sci-01',
    youtubeId: 'xuCn8ux2gbs',
    title: 'Timeline of Earth & Civilization in Fast Cuts',
    category: 'science',
    subtag: 'History',
    durationSec: 58,
  },
  {
    id: 'sci-02',
    youtubeId: 'k4R5wZs8cxI',
    title: 'How High-Bypass Jet Turbines Compress Air',
    category: 'science',
    subtag: 'Physics',
    durationSec: 44,
  },
  {
    id: 'sci-03',
    youtubeId: 'i810CxN5Q6Q',
    title: 'Deep Sea Bioluminescence Survival Signals',
    category: 'science',
    subtag: 'Biology',
    durationSec: 49,
  },
  {
    id: 'sci-04',
    youtubeId: 'c0KYU2j0TM4',
    title: 'Anechoic Acoustics & Silent Chamber Science',
    category: 'science',
    subtag: 'Acoustics',
    durationSec: 41,
  },

  // Motor & Gadgets
  {
    id: 'mot-01',
    youtubeId: 'ysz5S6PUM-U',
    title: 'Mechanical Calibre Gear Train Macro Assembly',
    category: 'motor',
    subtag: 'Horology',
    durationSec: 47,
  },
  {
    id: 'mot-02',
    youtubeId: 'EngW7tLk6R8',
    title: 'Aerodynamic Wind Tunnel Smoke Flow Test',
    category: 'motor',
    subtag: 'Aero',
    durationSec: 40,
  },
  {
    id: 'mot-03',
    youtubeId: 'aqz-KE-bpKQ',
    title: 'High-Frame-Rate Display & Motion Test Reel',
    category: 'motor',
    subtag: 'Hardware',
    durationSec: 54,
  },
  {
    id: 'mot-04',
    youtubeId: 'ScMzIvxBSi4',
    title: '5-Axis CNC Billet Aluminum Milling Pass',
    category: 'motor',
    subtag: 'Machining',
    durationSec: 36,
  },

  // Reality
  {
    id: 'rea-01',
    youtubeId: 'Bey4XXJAqS8',
    title: 'Tokyo Crossing Rainy Evening Street Slice',
    category: 'reality',
    subtag: 'Street',
    durationSec: 43,
  },
  {
    id: 'rea-02',
    youtubeId: 'C0DPdy98e4c',
    title: 'Compact Studio Desk Lighting Walkthrough',
    category: 'reality',
    subtag: 'Behind Scenes',
    durationSec: 35,
  },
  {
    id: 'rea-03',
    youtubeId: '6v2L2UGZJAM',
    title: 'Global Night Markets Quick Documentary',
    category: 'reality',
    subtag: 'Travel',
    durationSec: 52,
  },
  {
    id: 'rea-04',
    youtubeId: 'IUN664s7N-c',
    title: 'Nordic Timber Cabin Quiet Morning Slice',
    category: 'reality',
    subtag: 'Daily Life',
    durationSec: 48,
  },

  // Animals & Nature
  {
    id: 'ani-01',
    youtubeId: 'BHACKCNDMW8',
    title: 'Arctic Fox Snow Dive Precision Hunter',
    category: 'animals',
    subtag: 'Wildlife',
    durationSec: 46,
  },
  {
    id: 'ani-02',
    youtubeId: 'lE6RYpe9IT0',
    title: 'Hummingbird Hovering Wingbeat Macro',
    category: 'animals',
    subtag: 'Birds',
    durationSec: 39,
  },
  {
    id: 'ani-03',
    youtubeId: '1V_xRb0x9aw',
    title: 'Coral Reef Sea Turtle Open Water Glide',
    category: 'animals',
    subtag: 'Marine',
    durationSec: 51,
  },
  {
    id: 'ani-04',
    youtubeId: '6lt2JfJdGSY',
    title: 'Dolphin Pod Synchronous Wave Riding',
    category: 'animals',
    subtag: 'Ocean',
    durationSec: 44,
  },

  // Cooking & Food
  {
    id: 'coo-01',
    youtubeId: '1APwq1df6Mw',
    title: '60-Second Emulsified Garlic Pasta Technique',
    category: 'cooking',
    subtag: 'Pasta',
    durationSec: 55,
  },
  {
    id: 'coo-02',
    youtubeId: 'PUP7U5vTMM0',
    title: 'Classic Rolled French Omelette Pan Control',
    category: 'cooking',
    subtag: 'Technique',
    durationSec: 48,
  },
  {
    id: 'coo-03',
    youtubeId: 'ZJy1ajvMU1k',
    title: 'Artisan Hand-Pulled Noodles Rapid Stretch',
    category: 'cooking',
    subtag: 'Ramen',
    durationSec: 45,
  },
  {
    id: 'coo-04',
    youtubeId: 'V6g7P9E0m0s',
    title: 'Bottomless Portafilter Espresso Extraction',
    category: 'cooking',
    subtag: 'Coffee',
    durationSec: 34,
  },

  // Humor & Viral
  {
    id: 'hum-01',
    youtubeId: 'hY7m5jjJ9mM',
    title: 'Unexpected Feline Reflexes Short Cut',
    category: 'humor',
    subtag: 'Pets',
    durationSec: 42,
  },
  {
    id: 'hum-02',
    youtubeId: 'J---aiyznGQ',
    title: 'Classic Keyboard Cat Timing Loop',
    category: 'humor',
    subtag: 'Classic Viral',
    durationSec: 54,
  },
  {
    id: 'hum-03',
    youtubeId: 'O-6f5wQXSu8',
    title: 'Forced Perspective Illusion Rapid Reveal',
    category: 'humor',
    subtag: 'Illusion',
    durationSec: 37,
  },
  {
    id: 'hum-04',
    youtubeId: 'a3Z7zEc7AXQ',
    title: 'Deadpan Comedic Timing Micro Sketch',
    category: 'humor',
    subtag: 'Sketch',
    durationSec: 46,
  },

  // Cinema, Series & Culture
  {
    id: 'cin-01',
    youtubeId: 'YE7VzlLtp-4',
    title: 'Open Animation Short Film Lighting Reel',
    category: 'cinema',
    subtag: 'Animation',
    durationSec: 56,
  },
  {
    id: 'cin-02',
    youtubeId: 'RFinNxS5KN4',
    title: 'Practical Miniature Set Craft Breakdown',
    category: 'cinema',
    subtag: 'Practical VFX',
    durationSec: 50,
  },
  {
    id: 'cin-03',
    youtubeId: '8Z1eMy2FoX4',
    title: 'Single-Take Gimbal Tracking Shot Study',
    category: 'cinema',
    subtag: 'Directing',
    durationSec: 43,
  },
  {
    id: 'cin-04',
    youtubeId: 'K4TOrB7at0Y',
    title: '35mm Film Halation Color Grade Before/After',
    category: 'cinema',
    subtag: 'Color Grade',
    durationSec: 38,
  },
];

export function getYoutubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`;
}

export function getYoutubeEmbedUrl(youtubeId: string, autoplay: boolean): string {
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    rel: '0',
    playsinline: '1',
    enablejsapi: '1',
    modestbranding: '1',
  });
  return `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}
