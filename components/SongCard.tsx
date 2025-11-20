import React from 'react';
import { Play, MoreHorizontal, Activity } from 'lucide-react';
import { Song } from '../types';

interface SongCardProps {
  song: Song;
  onClick: () => void;
  isActive: boolean;
}

const SongCard: React.FC<SongCardProps> = ({ song, onClick, isActive }) => {
  return (
    <div 
      onClick={onClick}
      className={`group relative p-4 rounded-2xl transition-all duration-300 cursor-pointer border ${
        isActive 
          ? 'bg-white/10 border-indigo-500/50' 
          : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10'
      }`}
    >
      <div className="relative aspect-square mb-4 rounded-xl overflow-hidden">
        <img 
          src={song.imageUrl} 
          alt={song.title} 
          className={`w-full h-full object-cover transition duration-500 ${isActive ? 'scale-105' : 'group-hover:scale-105'}`}
        />
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition duration-300">
             <Play size={24} fill="currentColor" className="ml-1" />
          </div>
        </div>
        
        {/* Status Indicator */}
        {song.status === 'generating' && (
            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs flex items-center gap-1 text-yellow-400">
                <Activity size={12} className="animate-pulse" /> Generating
            </div>
        )}
      </div>

      <div>
        <h3 className={`font-semibold truncate transition ${isActive ? 'text-indigo-400' : 'text-white'}`}>
            {song.title}
        </h3>
        <p className="text-sm text-gray-400 truncate mt-1">{song.prompt}</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex gap-2 overflow-hidden">
            {song.tags.slice(0, 2).map((tag, i) => (
              <span key={i} className="text-[10px] uppercase tracking-wider bg-white/5 px-2 py-1 rounded text-gray-400">
                {tag}
              </span>
            ))}
          </div>
          <button className="text-gray-500 hover:text-white">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SongCard;