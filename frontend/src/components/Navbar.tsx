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
    <nav style={{ 
      position: 'sticky', 
      top: 0, 
      left: 0, 
      width: '100%', 
      zIndex: 1000, 
      background: 'var(--bg-color)',
      padding: '0.75rem 0',
      boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'between', padding: '0 2rem' }}>
        <div 
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
          onClick={() => onFeatureChange('home')}
        >
          <div className="button-3d" style={{ width: '40px', height: '40px', borderRadius: '12px', color: 'var(--primary-accent)', fontWeight: 900 }}>
            S
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#1a1a1a' }}>SpringAI</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, justifyContent: 'center' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onFeatureChange(item.id as Feature)}
              className={activeFeature === item.id ? 'nav-link active' : 'nav-link'}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              {item.icon}
              <span className="hidden sm:block">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="hidden md:flex">
          <button className="button-3d primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
            Go Premium
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

