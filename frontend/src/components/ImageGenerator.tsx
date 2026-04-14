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
      setError('Unable to generate image. Please try a different prompt.');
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
    <div className="fade-in" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
        {/* Input area */}
        <div className="card-3d" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="button-3d" style={{ width: '50px', height: '50px', borderRadius: '15px' }}>
              <ImageIcon size={24} className="primary" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Vision Studio</h2>
          </div>
          
          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.75rem', display: 'block' }}>Describe your vision</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A peaceful mountain landscape during sunset, oil painting style..."
                className="input-3d"
                style={{ width: '100%', minHeight: '150px', resize: 'none' }}
                disabled={isLoading}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
               <div className="button-3d" style={{ fontSize: '0.8rem', padding: '0.6rem', boxShadow: 'var(--shadow-inner)' }}>
                  <Camera size={14} style={{ marginRight: '6px' }}/> Portrait
               </div>
               <div className="button-3d" style={{ fontSize: '0.8rem', padding: '0.6rem', boxShadow: 'var(--shadow-inner)' }}>
                  <Layout size={14} style={{ marginRight: '6px' }}/> 1:1 Square
               </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="button-3d primary"
              style={{ width: '100%', padding: '1.25rem', marginTop: '1rem' }}
            >
              {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
              <span style={{ fontWeight: 700 }}>{isLoading ? 'Creating Magic...' : 'Generate Image'}</span>
            </button>
          </form>
        </div>

        {/* Output area */}
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isLoading && !result && !error && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 0.3 }} 
                className="text-center"
              >
                 <div className="button-3d" style={{ width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 1.5rem auto', boxShadow: 'var(--shadow-inner)' }}>
                    <ImageIcon size={40} />
                 </div>
                 <p style={{ fontWeight: 700 }}>Waiting for inspiration...</p>
              </motion.div>
            )}

            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="card-3d"
                style={{ width: '100%', aspectRatio: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyCenter: 'center', textAlign: 'center' }}
              >
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                   <div style={{ width: '80px', height: '80px', border: '5px solid #cbd5e0', borderTopColor: 'var(--primary-accent)', borderRadius: '50%' }} className="animate-spin" />
                   <Sparkles className="primary animate-pulse" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} size={30} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-accent)' }}>Generating Artwork</h3>
                <p style={{ color: 'var(--text-muted)' }}>Using AI to bring your ideas to life...</p>
              </motion.div>
            )}

            {error && (
              <div className="card-3d" style={{ padding: '3rem', textAlign: 'center' }}>
                <AlertCircle style={{ color: '#e53e3e', marginBottom: '1.5rem' }} size={48} />
                <h3 style={{ fontWeight: 800 }}>Something went wrong</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{error}</p>
                <button onClick={() => setError(null)} className="button-3d">Try Again</button>
              </div>
            )}

            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                <div className="card-3d" style={{ padding: '1rem', overflow: 'hidden' }}>
                  <img
                    src={result.url}
                    alt={result.prompt}
                    style={{ width: '100%', borderRadius: '12px', display: 'block' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={handleCopy}
                    className="button-3d"
                    style={{ flex: 1 }}
                  >
                    <Copy size={18} /> Copy Link
                  </button>
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-3d primary"
                    style={{ flex: 1, textDecoration: 'none' }}
                  >
                    <Download size={18} /> Download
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

