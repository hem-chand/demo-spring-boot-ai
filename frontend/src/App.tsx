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
      desc: 'Connect with our advanced language model for intelligent conversations and creative writing.',
      icon: <MessageSquare className="text-accent-blue" size={32} />,
      gradient: 'from-blue-500/20 to-indigo-500/20'
    },
    {
      id: 'image',
      title: 'Vision Studio',
      desc: 'Transform your wildest imaginations into stunning visual art with our high-fidelity generator.',
      icon: <ImageIcon className="text-accent-purple" size={32} />,
      gradient: 'from-purple-500/20 to-pink-500/20'
    },
    {
      id: 'recipe',
      title: 'Culinary AI',
      desc: 'Unlock infinite gastronomic possibilities with smart recipe generation tailored to your taste.',
      icon: <ChefHat className="text-accent-pink" size={32} />,
      gradient: 'from-pink-500/20 to-orange-500/20'
    }
  ];

  const renderContent = () => {
    if (activeFeature === 'home') {
      return (
        <div className="w-full space-y-20">
          <section className="text-center py-20 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none"
            >
              <div className="bg-blur-blob bg-accent-blue top-0 left-1/4 animate-float" />
              <div className="bg-blur-blob bg-accent-purple bottom-0 right-1/4 animate-float [animation-delay:2s]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
                <Sparkles size={16} className="text-accent-blue" />
                <span className="text-xs font-bold uppercase tracking-widest">Next Generation intelligence</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
                <span className="gradient-text">INTELLIGENCE</span><br />
                <span className="gradient-accent">REIMAGINED</span>
              </h1>
              <p className="text-muted text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-12">
                The ultimate AI playground powered by Spring Boot. Experience the convergence of speed, 
                elegance, and raw computational power.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setActiveFeature('chat')}
                  className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
                >
                  Get Started <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-colors">
                  View Source
                </button>
              </div>
            </motion.div>
          </section>

          <section className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                onClick={() => setActiveFeature(f.id as Feature)}
                className="premium-card p-8 rounded-3xl cursor-pointer group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-muted leading-relaxed mb-6">{f.desc}</p>
                <div className="flex items-center gap-2 text-accent-blue font-bold group-hover:gap-4 transition-all">
                  Explore Now <ArrowRight size={18} />
                </div>
              </motion.div>
            ))}
          </section>

          <section className="py-20 border-y border-white/5">
             <div className="flex flex-wrap justify-around gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
                <div className="flex items-center gap-3"><Zap size={24} /> <span className="text-xl font-bold">Ultra Fast</span></div>
                <div className="flex items-center gap-3"><Shield size={24} /> <span className="text-xl font-bold">Secure AI</span></div>
                <div className="flex items-center gap-3"><Globe size={24} /> <span className="text-xl font-bold">Cloud Sync</span></div>
                <div className="flex items-center gap-3"><Cpu size={24} /> <span className="text-xl font-bold">Spring Core</span></div>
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
    <div className="min-h-screen flex flex-col relative bg-secondary">
      <div className="noise" />
      
      <Navbar activeFeature={activeFeature} onFeatureChange={setActiveFeature} />

      <main className="flex-1 container py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t border-white/5 mt-auto">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-blue flex items-center justify-center text-white font-black text-xl">S</div>
            <div>
              <p className="font-bold leading-none">SpringAI</p>
              <p className="text-xs text-muted">Intelligent Platform</p>
            </div>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-muted">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
             <a href="https://github.com" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Github size={20} />
             </a>
          </div>
        </div>
        <div className="container mt-12 text-center text-xs text-muted/30">
          &copy; 2026 DemoSpringAI. Crafted for excellence.
        </div>
      </footer>
    </div>
  );
}

export default App;
