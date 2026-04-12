import { motion } from 'framer-motion';
import { Home, ImageIcon, MessageSquare, ChefHat } from 'lucide-react';
import { Feature } from '../App';

interface NavbarProps {
  activeFeature: Feature;
  onFeatureChange: (feature: Feature) => void;
}

const Navbar = ({ activeFeature, onFeatureChange }: NavbarProps) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'chat', label: 'Chat', icon: <MessageSquare size={18} /> },
    { id: 'image', label: 'Images', icon: <ImageIcon size={18} /> },
    { id: 'recipe', label: 'Recipes', icon: <ChefHat size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-secondary/80 backdrop-blur-md">
      <div className="container h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onFeatureChange('home')}
        >
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-black transition-transform group-hover:rotate-12">
            S
          </div>
          <span className="font-bold text-lg tracking-tight">SpringAI</span>
        </div>

        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onFeatureChange(item.id as Feature)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2
                ${activeFeature === item.id ? 'text-white' : 'text-muted hover:text-white hover:bg-white/5'}`}
            >
              {activeFeature === item.id && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {item.icon}
              <span className="hidden sm:block">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="px-5 py-2 text-sm font-bold bg-white text-black rounded-full hover:scale-105 transition-transform">
            Try Pro
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
