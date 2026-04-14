import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, MessageSquare, ChefHat, Github, Cpu, Sparkles, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import Navbar from './components/Navbar';
import ImageGenerator from './components/ImageGenerator';
import ChatAi from './components/ChatAi';
import RecipeGenerator from './components/RecipeGenerator';

export type Feature = 'home' | 'image' | 'chat' | 'recipe';

function App() {
  const [activeFeature, setActiveFeature] = useState<Feature>('home');

  const features = [
    {
      id: 'chat',
      title: 'Neural Chat',
      desc: 'Simple, intelligent conversations with our advanced AI core.',
      icon: <MessageSquare size={32} />,
    },
    {
      id: 'image',
      title: 'Vision Studio',
      desc: 'Create beautiful artwork with a classic, intuitive workspace.',
      icon: <ImageIcon size={32} />,
    },
    {
      id: 'recipe',
      title: 'Culinary AI',
      desc: 'Discover tailored recipes with the touch of a button.',
      icon: <ChefHat size={32} />,
    }
  ];

  const renderContent = () => {
    if (activeFeature === 'home') {
      return (
        <div className="fade-in">
          <section className="text-center py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-center mb-6">
                 <div className="button-3d" style={{ borderRadius: '50px', padding: '0.5rem 1.5rem' }}>
                    <Sparkles size={16} className="primary" style={{ marginRight: '8px' }} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>Classic AI Experience</span>
                 </div>
              </div>
              <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', color: '#2d3436' }}>
                Simple & <span style={{ color: 'var(--primary-accent)' }}>Powerful</span>
              </h1>
              <p style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 3rem auto', color: 'var(--text-muted)' }}>
                Experience a refined AI interface designed for clarity and ease of use. 
                Focus on your creativity while we handle the complexity.
              </p>
              <div className="flex justify-center gap-6">
                <button 
                  onClick={() => setActiveFeature('chat')}
                  className="button-3d primary"
                  style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}
                >
                  Start Exploring <ArrowRight size={20} />
                </button>
                <button className="button-3d" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
                  Learn More
                </button>
              </div>
            </motion.div>
          </section>

          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '4rem' }}>
            {features.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                onClick={() => setActiveFeature(f.id as Feature)}
                className="card-3d"
                style={{ cursor: 'pointer', textAlign: 'center' }}
              >
                <div className="button-3d" style={{ width: '80px', height: '80px', borderRadius: '20px', margin: '0 auto 1.5rem auto' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>{f.title}</h3>
                <p style={{ marginBottom: '1.5rem' }}>{f.desc}</p>
                <span className="primary" style={{ fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  Launch App <ArrowRight size={16} />
                </span>
              </motion.div>
            ))}
          </section>

          <section style={{ marginTop: '6rem', padding: '3rem', borderRadius: '30px', boxShadow: 'var(--shadow-inner)' }}>
             <div className="flex flex-wrap justify-around gap-8" style={{ opacity: 0.7 }}>
                <div className="flex items-center gap-2"><Zap size={20} /> <span style={{ fontWeight: 600 }}>Fast</span></div>
                <div className="flex items-center gap-2"><Shield size={20} /> <span style={{ fontWeight: 600 }}>Secure</span></div>
                <div className="flex items-center gap-2"><Globe size={20} /> <span style={{ fontWeight: 600 }}>Global</span></div>
                <div className="flex items-center gap-2"><Cpu size={20} /> <span style={{ fontWeight: 600 }}>Smart</span></div>
             </div>
          </section>
        </div>
      );
    }

    switch (activeFeature) {
      case 'image': return <ImageGenerator key="image" />;
      case 'chat': return <ChatAi key="chat" />;
      case 'recipe': return <RecipeGenerator key="recipe" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeFeature={activeFeature} onFeatureChange={setActiveFeature} />

      <main className="flex-1 container">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer style={{ marginTop: 'auto', padding: '4rem 0', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="button-3d" style={{ width: '50px', height: '50px', borderRadius: '15px', color: 'var(--primary-accent)', fontSize: '1.5rem' }}>S</div>
            <div>
              <p style={{ fontWeight: 800, fontSize: '1.1rem' }}>SpringAI</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Classic Intelligence</p>
            </div>
          </div>
          
          <div className="flex gap-8" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Contact Us</a>
          </div>

          <div className="flex items-center gap-4">
             <a href="https://github.com" className="button-3d" style={{ padding: '0.8rem', borderRadius: '50%' }}>
                <Github size={20} />
             </a>
          </div>
        </div>
        <div className="text-center mt-12" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', opacity: 0.5 }}>
          &copy; 2026 DemoSpringAI. Designed for simplicity.
        </div>
      </footer>
    </div>
  );
}

export default App;
