import React, { useState } from 'react';
import { Download, Instagram, Link as LinkIcon, Loader2, AlertCircle, CheckCircle2, Play, Github, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReelData {
  videoUrl: string;
  thumbnailUrl: string | null;
  title: string;
}

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reelData, setReelData] = useState<ReelData | null>(null);

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setReelData(null);

    try {
      const response = await fetch('/api/fetch-reel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch Reel');
      }

      setReelData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!reelData) return;
    window.open(reelData.videoUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Background Gradient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-orange-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase italic">ReelFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">How it works</a>
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">FAQ</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <Twitter className="w-5 h-5" />
          </button>
          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-32">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-6">
              Download <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Reels</span> <br />
              In Seconds.
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto font-medium">
              The fastest way to save your favorite Instagram Reels in high quality. No login required, completely free.
            </p>
          </motion.div>
        </div>

        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative group max-w-3xl mx-auto"
        >
          <div className="mb-4 flex items-center justify-between px-2">
            <label htmlFor="reel-url" className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-500 italic">
              Enter Reel URL
            </label>
            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-medium">
              Supports Reels & Videos
            </span>
          </div>
          
          <form onSubmit={handleFetch} className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-purple-600 rounded-3xl blur opacity-25 group-focus-within:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex flex-col md:flex-row gap-4 p-3 bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
              <div className="flex-1 flex items-center px-5 gap-4">
                <div className="p-2 bg-white/5 rounded-lg">
                  <LinkIcon className="w-5 h-5 text-orange-500" />
                </div>
                <input
                  id="reel-url"
                  type="text"
                  placeholder="https://www.instagram.com/reels/..."
                  className="w-full bg-transparent border-none focus:ring-0 text-white text-lg placeholder:text-zinc-700 py-4"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  autoComplete="off"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !url}
                className="bg-white text-black font-black px-10 py-5 rounded-2xl hover:bg-orange-500 hover:text-white transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group/btn shadow-xl shadow-black/20"
              >
                {loading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <span className="uppercase italic tracking-tight">Fetch Reel</span>
                    <Download className="w-5 h-5 group-hover/btn:translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
          
          <p className="mt-4 text-center text-zinc-600 text-xs font-medium">
            Paste the link and we'll handle the rest. No login required.
          </p>
        </motion.div>

        {/* Results / Error Section */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </motion.div>
            )}

            {reelData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm"
              >
                <div className="grid md:grid-cols-2 gap-8 p-8">
                  <div className="relative aspect-[9/16] bg-black rounded-2xl overflow-hidden group/preview">
                    {reelData.thumbnailUrl && (
                      <img
                        src={reelData.thumbnailUrl}
                        alt="Reel Preview"
                        className="w-full h-full object-cover opacity-80"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover/preview:scale-110 transition-transform cursor-pointer">
                        <Play className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-emerald-400 mb-4">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-sm font-bold uppercase tracking-wider">Ready to download</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-6 line-clamp-2">{reelData.title}</h3>
                    
                    <div className="space-y-4">
                      <button
                        onClick={handleDownload}
                        className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white font-black py-5 rounded-2xl hover:shadow-[0_0_40px_rgba(249,115,22,0.3)] transition-all duration-500 flex items-center justify-center gap-3 text-xl uppercase italic"
                      >
                        <Download className="w-6 h-6" />
                        Download Now
                      </button>
                      <p className="text-center text-zinc-500 text-sm">
                        HD Quality • MP4 Format • No Watermark
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Features Grid */}
        {!reelData && !loading && (
          <div className="mt-32 grid md:grid-cols-3 gap-8">
            {[
              { title: "High Quality", desc: "Download videos in their original resolution without any loss." },
              { title: "Fast & Free", desc: "Our servers process links instantly. No subscription needed." },
              { title: "Secure", desc: "We don't store your data or require any Instagram login." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="p-8 bg-zinc-900/30 border border-white/5 rounded-3xl hover:border-white/10 transition-colors"
              >
                <h4 className="text-lg font-bold mb-2 uppercase italic tracking-tight">{feature.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Instagram className="w-5 h-5" />
            <span className="text-sm font-bold uppercase italic tracking-tighter">ReelFlow</span>
          </div>
          <p className="text-zinc-600 text-sm">
            © 2026 ReelFlow. Not affiliated with Instagram or Meta.
          </p>
          <div className="flex gap-6 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
