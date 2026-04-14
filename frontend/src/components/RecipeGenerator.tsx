import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, Loader2, Utensils, Timer, Users, List, Play, Zap, Info } from 'lucide-react';

interface RecipeData {
  recipe: string;
  dish: string;
}

const RecipeGenerator = () => {
  const [dish, setDish] = useState('');
  const [recipeData, setRecipeData] = useState<RecipeData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dish.trim() || isLoading) return;

    setIsLoading(true);
    setRecipeData(null);

    try {
      const response = await fetch('/api/ai/recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ dish }),
      });

      if (!response.ok) throw new Error('Failed to generate recipe');

      const data = await response.json();
      setRecipeData(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatRecipe = (text: string) => {
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed && line !== '') return <div key={i} style={{ height: '1.5rem' }} />;
      
      if (line.startsWith('DISH NAME:')) {
        return <h2 key={i} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-accent)', marginBottom: '2rem' }}>{line.replace('DISH NAME:', '').trim()}</h2>;
      }
      if (line.startsWith('INGREDIENTS:')) {
        return <h3 key={i} style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '2.5rem', marginBottom: '1.5rem' }}><List size={24} className="primary" /> Ingredients</h3>;
      }
      if (line.startsWith('INSTRUCTIONS:')) {
        return <h3 key={i} style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '2.5rem', marginBottom: '1.5rem' }}><Play size={24} className="primary" /> Method</h3>;
      }
      if (line.startsWith('TIPS:')) {
        return (
          <div 
            key={i} 
            className="card-3d"
            style={{ marginTop: '2.5rem', padding: '1.5rem', boxShadow: 'var(--shadow-inner)', background: '#f8fafc' }}
          >
            <div style={{ display: 'flex', alignItems: 'start', gap: '1rem' }}>
               <Info className="primary" size={24} />
               <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Chef's Tip</span>
                  <p style={{ fontWeight: 500, fontStyle: 'italic' }}>{line.replace('TIPS:', '').trim()}</p>
               </div>
            </div>
          </div>
        );
      }
      
      if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
        return (
          <div 
            key={i} 
            style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 0', borderBottom: '1px solid rgba(0,0,0,0.02)' }}
          >
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-accent)' }} />
            <span style={{ fontSize: '1.1rem' }}>{trimmed.replace(/^[•-]\s*/, '')}</span>
          </div>
        );
      }
      
      if (trimmed.match(/^\d+\.?\s/)) {
        return (
          <div 
            key={i} 
            style={{ display: 'flex', gap: '1.5rem', padding: '1rem 0', alignItems: 'start' }}
          >
            <div className="button-3d" style={{ width: '35px', height: '35px', borderRadius: '50%', fontSize: '0.8rem', flexShrink: 0, boxShadow: 'var(--shadow-inner)' }}>
              {trimmed.split('.')[0]}
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>{trimmed.replace(/^\d+\.?\s/, '')}</p>
          </div>
        );
      }
      
      return <p key={i} style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{line}</p>;
    });
  };

  return (
    <div className="fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="card-3d" style={{ padding: '2.5rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2rem' }}>
           <div className="button-3d" style={{ width: '64px', height: '64px', borderRadius: '15px' }}>
              <ChefHat size={32} className="primary" />
           </div>
           <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Culinary Engine</h2>
              <p style={{ color: 'var(--text-muted)' }}>Generate masterful recipes instantly</p>
           </div>
           <form onSubmit={handleGenerate} style={{ display: 'flex', gap: '1rem', minWidth: '350px' }}>
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="What are we cooking?"
                className="input-3d"
                style={{ flex: 1 }}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !dish.trim()}
                className="button-3d primary"
                style={{ padding: '0 1.5rem' }}
              >
                {isLoading ? <Loader2 size={24} className="animate-spin" /> : <Zap size={24} />}
              </button>
           </form>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24"
          >
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
               <div style={{ width: '80px', height: '80px', border: '5px solid #cbd5e0', borderTopColor: 'var(--primary-accent)', borderRadius: '50%' }} className="animate-spin" />
               <Utensils className="primary animate-pulse" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} size={30} />
            </div>
            <h3 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 800 }}>Preparing Recipe...</h3>
          </motion.div>
        )}

        {recipeData && (
          <motion.div
            key="recipe"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-3d"
            style={{ padding: '4rem' }}
          >
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
               <div className="button-3d" style={{ fontSize: '0.75rem', padding: '0.5rem 1rem', boxShadow: 'var(--shadow-inner)' }}>
                  <Timer size={14} className="primary" style={{ marginRight: '6px' }}/> 35 Mins
               </div>
               <div className="button-3d" style={{ fontSize: '0.75rem', padding: '0.5rem 1rem', boxShadow: 'var(--shadow-inner)' }}>
                  <Users size={14} className="primary" style={{ marginRight: '6px' }}/> 2 Servings
               </div>
            </div>

            <div style={{ maxWidth: '800px' }}>
              {formatRecipe(recipeData.recipe)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RecipeGenerator;

