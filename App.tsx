import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import SongCard from './components/SongCard';
import { MOODS, MOCK_SONGS } from './constants';
import { Song, MoodOption } from './types';
import { Sparkles, Search, Mic, AlertCircle, Activity } from 'lucide-react';
import { generateSunoPrompt } from './services/geminiService';
import { generateMusic } from './services/sunoService';

const App: React.FC = () => {
  const [promptText, setPromptText] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);
  const [songs, setSongs] = useState<Song[]>(MOCK_SONGS);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [sunoCookie, setSunoCookie] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Generate function combining Gemini and Suno Logic
  const handleGenerate = async () => {
    if (!promptText && !selectedMood) return;
    setIsGenerating(true);
    setErrorMsg(null);

    try {
      // 1. Use Gemini to create the prompt
      const moodText = selectedMood ? selectedMood.label : 'Neutral';
      const contextText = promptText;
      
      console.log("Step 1: Asking Gemini for prompt...");
      const geminiResult = await generateSunoPrompt(moodText, contextText);
      
      // 2. Use the "Suno" Service (Simulated or Real if cookie present)
      console.log("Step 2: Sending to Suno Service...", geminiResult);
      const newSong = await generateMusic(
        geminiResult.prompt, 
        geminiResult.tags, 
        geminiResult.title,
        sunoCookie
      );

      setSongs(prev => [newSong, ...prev]);
      setCurrentSong(newSong);

    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to generate music. Please check console.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#0f0f11] text-white overflow-hidden selection:bg-indigo-500/30">
      
      <Sidebar />
      
      <main className="flex-1 h-full overflow-y-auto relative flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-40 w-full bg-[#0f0f11]/80 backdrop-blur-md border-b border-white/5 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 w-full max-w-xl bg-white/5 rounded-full px-4 py-2 border border-white/10 focus-within:border-indigo-500/50 transition">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for vibes, artists, or genres..." 
              className="bg-transparent border-none outline-none w-full text-sm placeholder-gray-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <button 
                onClick={() => setShowSettings(!showSettings)}
                className="text-xs font-medium text-gray-400 hover:text-white transition"
            >
                {sunoCookie ? 'API Key Set' : 'Set Cookie'}
            </button>
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">
              JD
            </div>
          </div>
        </header>

        {/* Cookie/Settings Panel */}
        {showSettings && (
            <div className="mx-8 mt-4 p-4 bg-gray-900 rounded-xl border border-white/10">
                <h3 className="text-sm font-bold mb-2">Suno Cookie Configuration</h3>
                <p className="text-xs text-gray-400 mb-2">Paste your Suno.ai cookie here to enable integration (requires proxy). Leave empty for simulation mode.</p>
                <input 
                    type="text" 
                    value={sunoCookie}
                    onChange={(e) => setSunoCookie(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded p-2 text-xs text-gray-300"
                    placeholder="Cookie: ..."
                />
            </div>
        )}

        {/* Content Container */}
        <div className="p-8 pb-32 max-w-7xl mx-auto w-full">
          
          {/* Hero / Creation Section */}
          <section className="mb-12">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-purple-900 to-black border border-white/10 p-8 md:p-12">
              {/* Background effects */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  What is your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">mood</span> today?
                </h2>
                <p className="text-gray-300 mb-8 text-lg">
                    Describe your feeling, and our Gemini + Suno engine will compose the perfect soundtrack for you.
                </p>

                {/* Mood Selectors */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {MOODS.map(mood => (
                    <button
                      key={mood.id}
                      onClick={() => setSelectedMood(mood === selectedMood ? null : mood)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 border ${
                        selectedMood?.id === mood.id 
                          ? `bg-gradient-to-r ${mood.color} text-white border-transparent shadow-lg shadow-indigo-500/20` 
                          : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      <span>{mood.icon}</span>
                      {mood.label}
                    </button>
                  ))}
                </div>

                {/* Input Area */}
                <div className="flex flex-col md:flex-row gap-4 items-stretch">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={promptText}
                      onChange={(e) => setPromptText(e.target.value)}
                      placeholder={selectedMood ? `Describe your ${selectedMood.label.toLowerCase()} song...` : "E.g., A cyberpunk chase scene in rainy Tokyo"}
                      className="w-full h-14 bg-black/30 backdrop-blur-md border border-white/20 rounded-2xl px-6 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition"
                    />
                    <Mic className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white cursor-pointer" size={20} />
                  </div>
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating || (!promptText && !selectedMood)}
                    className={`h-14 px-8 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all ${
                        isGenerating 
                        ? 'bg-gray-700 cursor-not-allowed text-gray-400' 
                        : 'bg-white text-black hover:bg-gray-200 active:scale-95 shadow-lg shadow-white/10'
                    }`}
                  >
                    {isGenerating ? (
                        <><div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Creating...</>
                    ) : (
                        <><Sparkles size={20} /> Generate Music</>
                    )}
                  </button>
                </div>
                
                {errorMsg && (
                    <div className="mt-4 flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle size={16} /> {errorMsg}
                    </div>
                )}
              </div>
            </div>
          </section>

          {/* Recent Creations */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Activity size={20} className="text-indigo-500" />
                Your Creations
              </h3>
              <button className="text-sm text-gray-400 hover:text-white">View All</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {songs.map((song) => (
                <SongCard 
                  key={song.id} 
                  song={song} 
                  isActive={currentSong?.id === song.id}
                  onClick={() => setCurrentSong(song)} 
                />
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Sticky Player */}
      <Player currentSong={currentSong} />
    </div>
  );
};

export default App;