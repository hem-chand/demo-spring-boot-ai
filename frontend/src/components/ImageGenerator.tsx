import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Download, Copy, Loader2, Sparkles, AlertCircle, Zap, Camera, Layout } from 'lucide-react';

interface GeneratedImage {
  url: string;
  prompt: string;
}

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<GeneratedImage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`/api/ai/generate-image?prompt=${encodeURIComponent(prompt)}`);
      if (!response.ok) throw new Error('Failed to generate image');

      const data = await response.json();
      setResult({
        url: data.imageUrl,
        prompt: data.prompt,
      });
    } catch (err) {
      console.error('Error:', err);
      setError('Neural network timeout. Please refine your prompt.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.url);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12">
      <div className="grid md:grid-cols-5 gap-8">
        {/* Input Sidebar */}
        <div className="md:col-span-2 space-y-6">
           <div className="premium-card p-8 rounded-3xl space-y-6">
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-10 h-10 rounded-xl bg-accent-purple/20 flex items-center justify-center text-accent-purple">
                    <Sparkles size={20} />
                 </div>
                 <h2 className="text-2xl font-bold">Studio</h2>
              </div>
              
              <form onSubmit={handleGenerate} className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted">Creative Context</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Cyberpunk forest at night, bioluminescent plants, volumetric lighting, 8k..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 min-h-[180px] focus:outline-none focus:border-accent-purple/50 transition-all resize-none font-medium placeholder:text-muted/20"
                    disabled={isLoading}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-bold text-muted cursor-default">
                      <Camera size={14}/> Cinematic
                   </div>
                   <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-bold text-muted cursor-default">
                      <Layout size={14}/> 16:9
                   </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !prompt.trim()}
                  className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 disabled:opacity-20"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
                  <span>{isLoading ? 'Synthesizing...' : 'Generate Art'}</span>
                </button>
              </form>
           </div>
        </div>

        {/* Viewport */}
        <div className="md:col-span-3 min-h-[500px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isLoading && !result && !error && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="text-center space-y-6 opacity-20"
              >
                 <div className="w-24 h-24 border-2 border-dashed border-white rounded-full flex items-center justify-center mx-auto">
                    <ImageIcon size={40} />
                 </div>
                 <p className="font-bold uppercase tracking-widest text-sm">Waiting for prompt input</p>
              </motion.div>
            )}

            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="w-full aspect-square md:aspect-auto md:h-full premium-card rounded-3xl flex flex-col items-center justify-center p-12 text-center"
              >
                <div className="relative mb-8">
                  <div className="w-24 h-24 border-4 border-white/5 border-t-accent-purple rounded-full animate-spin" />
                  <Sparkles className="absolute inset-0 m-auto text-accent-purple animate-pulse" size={32} />
                </div>
                <h3 className="text-3xl font-black gradient-accent mb-2">Neural Rendering</h3>
                <p className="text-muted font-medium italic">Simulating millions of artistic possibilities...</p>
              </motion.div>
            )}

            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="premium-card p-10 rounded-3xl text-center space-y-4 border-red-500/20"
              >
                <AlertCircle className="text-red-500 mx-auto" size={48} />
                <h3 className="text-2xl font-bold">Generation Failure</h3>
                <p className="text-muted">{error}</p>
                <button onClick={() => setError(null)} className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-bold">Dismiss</button>
              </motion.div>
            )}

            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
                className="w-full h-full space-y-6"
              >
                <div className="relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                  <img
                    src={result.url}
                    alt={result.prompt}
                    className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-sm font-medium italic text-white/70 line-clamp-2">"{result.prompt}"</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleCopy}
                    className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <Copy size={18} /> URL
                  </button>
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 bg-white text-black rounded-2xl font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                  >
                    <Download size={18} /> HD Export
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
