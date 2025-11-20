import { Song, MoodOption } from './types';

export const MOODS: MoodOption[] = [
  { id: 'chill', label: 'Chill', color: 'from-blue-400 to-cyan-300', icon: '☕', description: 'Relaxing beats to unwind' },
  { id: 'energetic', label: 'Energetic', color: 'from-orange-400 to-red-500', icon: '⚡', description: 'High tempo to get you moving' },
  { id: 'melancholic', label: 'Melancholic', color: 'from-indigo-400 to-purple-500', icon: '🌧️', description: 'Deep, emotional melodies' },
  { id: 'focus', label: 'Focus', color: 'from-emerald-400 to-teal-500', icon: '🎯', description: 'Instrumental flow for work' },
  { id: 'party', label: 'Party', color: 'from-pink-500 to-rose-500', icon: '🎉', description: 'Upbeat dance anthems' },
];

export const MOCK_SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    imageUrl: 'https://picsum.photos/400/400?random=1',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    prompt: 'Synthwave, retro, driving beat, 80s nostalgia',
    mood: 'Energetic',
    duration: '3:45',
    createdAt: new Date(),
    status: 'complete',
    tags: ['Synthwave', 'Retro', 'Electronic']
  },
  {
    id: '2',
    title: 'Rainy Cafe Jazz',
    imageUrl: 'https://picsum.photos/400/400?random=2',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    prompt: 'Smooth jazz, piano, rain ambience, lo-fi',
    mood: 'Chill',
    duration: '4:20',
    createdAt: new Date(),
    status: 'complete',
    tags: ['Jazz', 'Lo-fi', 'Piano']
  }
];

export const SUNO_API_BASE = "https://studio-api.suno.ai/api"; 
// Note: In a real scenario, this would likely need a proxy due to CORS.
