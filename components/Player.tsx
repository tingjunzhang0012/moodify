import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize2, Repeat, Shuffle } from 'lucide-react';
import { Song } from '../types';

interface PlayerProps {
  currentSong: Song | null;
}

const Player: React.FC<PlayerProps> = ({ currentSong }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentSong) {
      setIsPlaying(true);
      setProgress(0);
      if (audioRef.current) {
        audioRef.current.src = currentSong.audioUrl;
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
    }
  }, [currentSong]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#0a0a0c]/90 backdrop-blur-lg border-t border-white/10 flex items-center px-4 md:px-8 z-50">
      <audio 
        ref={audioRef} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
      />
      
      {/* Song Info */}
      <div className="flex items-center gap-4 w-1/4">
        <img 
          src={currentSong.imageUrl} 
          alt={currentSong.title} 
          className="w-14 h-14 rounded-lg object-cover shadow-lg"
        />
        <div className="hidden sm:block">
          <h4 className="text-white font-medium truncate">{currentSong.title}</h4>
          <p className="text-gray-400 text-xs truncate">{currentSong.tags.join(', ')}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto">
        <div className="flex items-center gap-6 mb-2">
          <button className="text-gray-400 hover:text-white transition"><Shuffle size={18} /></button>
          <button className="text-gray-300 hover:text-white transition"><SkipBack size={20} /></button>
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button className="text-gray-300 hover:text-white transition"><SkipForward size={20} /></button>
          <button className="text-gray-400 hover:text-white transition"><Repeat size={18} /></button>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full flex items-center gap-3 text-xs text-gray-400 font-mono">
          <span>0:00</span>
          <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer relative group">
            <div 
              className="h-full bg-indigo-500 rounded-full relative" 
              style={{ width: `${progress}%` }}
            >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition shadow" />
            </div>
          </div>
          <span>{currentSong.duration === 'Generating...' ? '--:--' : currentSong.duration}</span>
        </div>
      </div>

      {/* Volume / Extras */}
      <div className="w-1/4 flex items-center justify-end gap-4">
        <Volume2 size={20} className="text-gray-400" />
        <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-gray-400" />
        </div>
        <Maximize2 size={18} className="text-gray-400 hover:text-white cursor-pointer" />
      </div>
    </div>
  );
};

export default Player;