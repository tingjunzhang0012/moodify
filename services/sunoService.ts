import { Song } from '../types';

// This service mimics the functionality found in unofficial Suno API wrappers.
// Note: Direct calls to Suno API from the browser often fail due to CORS. 
// This implementation is structured to work if a proxy is present, or fallback to simulation.

export const generateMusic = async (
  prompt: string, 
  tags: string, 
  title: string, 
  cookie: string
): Promise<Song> => {
  
  console.log(`[SunoService] Generating music with Prompt: ${prompt}, Tags: ${tags}`);

  // 1. Attempt to call the real API if a cookie is provided (and assume user has a proxy or extension)
  if (cookie && cookie.length > 20) {
    try {
        // This structure mirrors the unofficial API behavior
        const response = await fetch("https://studio-api.suno.ai/api/generate/v2/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Cookie": cookie,
                // Common headers required by these endpoints
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
            },
            body: JSON.stringify({
                gpt_description_prompt: prompt,
                mv: "chirp-v3-0",
                prompt: "",
                make_instrumental: false 
            })
        });

        if (response.ok) {
            const data = await response.json();
            // Transform real response
            const clip = data.clips?.[0];
            if(clip) {
                return {
                    id: clip.id,
                    title: clip.title || title,
                    imageUrl: clip.image_url || 'https://picsum.photos/400/400',
                    audioUrl: clip.audio_url || '',
                    prompt: prompt,
                    mood: tags,
                    duration: 'Generating...',
                    createdAt: new Date(),
                    status: 'generating',
                    tags: tags.split(',')
                };
            }
        }
    } catch (e) {
        console.warn("Real Suno API call failed (expected without proxy), falling back to simulation.", e);
    }
  }

  // 2. Fallback Simulation (for demo purposes within the web app)
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  return {
    id: Math.random().toString(36).substring(7),
    title: title,
    imageUrl: `https://picsum.photos/400/400?random=${Math.floor(Math.random() * 1000)}`,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', // Placeholder audio
    prompt: prompt,
    mood: 'Custom',
    duration: '0:00', // Placeholder until loaded
    createdAt: new Date(),
    status: 'complete', // Immediately complete for demo
    tags: tags.split(',').map(t => t.trim())
  };
};
