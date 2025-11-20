import React from 'react';
import { Home, Music, Heart, Settings, User, Disc } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-full bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col p-6 hidden md:flex">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <Disc className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Moodify
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        <SidebarItem icon={<Home size={20} />} label="Home" active />
        <SidebarItem icon={<Music size={20} />} label="My Library" />
        <SidebarItem icon={<Heart size={20} />} label="Favorites" />
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 space-y-2">
        <SidebarItem icon={<Settings size={20} />} label="Settings" />
        <SidebarItem icon={<User size={20} />} label="Profile" />
      </div>
    </div>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <button
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-white/10 text-white font-medium' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default Sidebar;