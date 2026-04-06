import React from 'react';
import ImageGenerator from './components/ImageGenerator';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30">
      <header className="border-b border-white/5 py-4 px-8 flex justify-between items-center bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-black text-xl">V</div>
          <span className="font-serif text-xl font-bold tracking-tight">Visionary</span>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Gallery</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="px-4 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-all">Sign In</a>
        </nav>
      </header>

      <main>
        <ImageGenerator />
      </main>

      <footer className="py-12 px-8 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>© 2026 Visionary AI Studio. Powered by Gemini 2.5 Flash Image.</p>
      </footer>
    </div>
  );
}
