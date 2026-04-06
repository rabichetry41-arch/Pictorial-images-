import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Image as ImageIcon, Loader2, Download, RefreshCw, Wand2 } from "lucide-react";

const STYLES = [
  { id: 'animated', label: 'Animated', prompt: 'in a high-quality 3D animated movie style, Pixar-like, vibrant colors, expressive characters' },
  { id: 'cartoon', label: 'Cartoon', prompt: 'in a classic 2D cartoon style, bold outlines, flat colors, playful and whimsical' },
  { id: 'realistic', label: 'Realistic', prompt: 'photorealistic, high detail, 8k resolution, natural lighting, cinematic composition' },
  { id: 'pictorial', label: 'Pictorial', prompt: 'in a pictorial art style, painterly brushstrokes, artistic texture, impressionistic' },
];

const SUGGESTIONS = [
  "A majestic dragon soaring over a crystal mountain range",
  "A futuristic city with flying cars and neon lights",
  "A cozy cottage in a mystical forest with glowing mushrooms",
  "An astronaut exploring an underwater alien civilization",
  "A steampunk owl with mechanical wings and brass gears",
];

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const fullPrompt = `${prompt}, ${selectedStyle.prompt}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: fullPrompt }],
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          setGeneratedImage(`data:image/png;base64,${base64Data}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        throw new Error("No image was generated. Please try a different prompt.");
      }
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSurpriseMe = () => {
    const randomPrompt = SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)];
    setPrompt(randomPrompt);
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `visionary-ai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Controls */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-5xl font-serif font-bold tracking-tight text-gradient">
              Visionary AI
            </h1>
            <p className="text-gray-400 text-lg">
              Transform your imagination into stunning visual art.
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                Describe your vision
              </label>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A serene lake at sunset with mountains in the background..."
                  className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all resize-none"
                />
                <button
                  onClick={handleSurpriseMe}
                  className="absolute bottom-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-gray-400 hover:text-white"
                  title="Surprise Me"
                >
                  <Wand2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                Select Style
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                      selectedStyle.id === style.id
                        ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={generateImage}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 text-lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Masterpiece
                </>
              )}
            </button>

            {error && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-sm bg-red-400/10 p-3 rounded-xl border border-red-400/20"
              >
                {error}
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Right Column: Preview */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square rounded-3xl overflow-hidden glass group"
        >
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center space-y-4 p-8 text-center"
              >
                <div className="relative">
                  <Loader2 className="animate-spin text-orange-500" size={48} />
                  <div className="absolute inset-0 blur-xl bg-orange-500/20 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-medium">Creating your vision...</p>
                  <p className="text-sm text-gray-500 italic">"The canvas of imagination is being painted."</p>
                </div>
              </motion.div>
            ) : generatedImage ? (
              <motion.div
                key="image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full w-full relative"
              >
                <img
                  src={generatedImage}
                  alt="Generated AI Art"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button
                    onClick={downloadImage}
                    className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform shadow-xl"
                    title="Download"
                  >
                    <Download size={24} />
                  </button>
                  <button
                    onClick={generateImage}
                    className="p-4 bg-white/20 backdrop-blur-md text-white rounded-full hover:scale-110 transition-transform border border-white/30"
                    title="Regenerate"
                  >
                    <RefreshCw size={24} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-gray-600 p-12 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <ImageIcon size={40} />
                </div>
                <h3 className="text-xl font-medium text-gray-400 mb-2">Ready to Create?</h3>
                <p className="text-sm max-w-xs">
                  Enter a prompt and select a style to see the magic happen here.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-20 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-500"
      >
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-400 uppercase tracking-wider text-xs">High Quality</h4>
          <p>Generated using Gemini 2.5 Flash Image model for superior artistic results.</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-400 uppercase tracking-wider text-xs">Versatile Styles</h4>
          <p>Switch between animated, cartoon, realistic, and pictorial styles instantly.</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-400 uppercase tracking-wider text-xs">Fast Processing</h4>
          <p>Optimized for speed without compromising on the intricate details of your art.</p>
        </div>
      </motion.div>
    </div>
  );
}
