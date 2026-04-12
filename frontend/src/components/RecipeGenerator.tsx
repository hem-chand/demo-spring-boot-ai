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
      if (!trimmed && line !== '') return <div key={i} className="h-4" />;
      
      if (line.startsWith('DISH NAME:')) {
        return <h2 key={i} className="text-5xl font-black mb-10 tracking-tighter leading-none">{line.replace('DISH NAME:', '').trim()}</h2>;
      }
      if (line.startsWith('INGREDIENTS:')) {
        return <h3 key={i} className="text-2xl font-bold flex items-center gap-3 mt-12 mb-8 text-white"><List size={24} /> Ingredients</h3>;
      }
      if (line.startsWith('INSTRUCTIONS:')) {
        return <h3 key={i} className="text-2xl font-bold flex items-center gap-3 mt-16 mb-8 text-white"><Play size={24} /> Process</h3>;
      }
      if (line.startsWith('TIPS:')) {
        return (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 p-8 bg-accent-blue/5 border border-accent-blue/20 rounded-3xl relative overflow-hidden"
          >
            <div className="flex items-start gap-4">
               <Info className="text-accent-blue flex-shrink-0" size={24} />
               <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-blue">Chef's Secret</span>
                  <p className="text-lg font-medium text-white/80 leading-relaxed italic">{line.replace('TIPS:', '').trim()}</p>
               </div>
            </div>
          </motion.div>
        );
      }
      
      if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
        return (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 py-4 border-b border-white/5 last:border-0"
          >
            <div className="w-2 h-2 rounded-full bg-accent-blue" />
            <span className="text-lg font-medium text-white/90">{trimmed.replace(/^[•-]\s*/, '')}</span>
          </motion.div>
        );
      }
      
      if (trimmed.match(/^\d+\.?\s/)) {
        return (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-12 py-6 border-l border-white/10 mb-2"
          >
            <div className="absolute left-[-1px] top-4 w-[2px] h-12 bg-accent-blue" />
            <span className="absolute left-4 top-6 text-sm font-black text-muted opacity-30">{trimmed.split('.')[0]}</span>
            <p className="text-xl font-medium leading-relaxed text-white/90">{trimmed.replace(/^\d+\.?\s/, '')}</p>
          </motion.div>
        );
      }
      
      return <p key={i} className="text-lg text-muted leading-relaxed mb-4">{line}</p>;
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12">
      <div className="premium-card p-8 rounded-3xl">
        <div className="flex flex-col md:flex-row items-center gap-6">
           <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-accent-pink flex-shrink-0">
              <ChefHat size={32} />
           </div>
           <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-black tracking-tight">Culinary Engine</h2>
              <p className="text-muted font-medium">Generate gourmet recipes with a single prompt.</p>
           </div>
           <form onSubmit={handleGenerate} className="flex-1 w-full flex gap-3">
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="Dish name..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-pink/50 transition-all font-medium"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !dish.trim()}
                className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-transform disabled:opacity-20 flex items-center gap-2"
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
                <span>Go</span>
              </button>
           </form>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32"
          >
            <div className="relative mb-8 scale-150">
              <div className="w-20 h-20 border-4 border-white/5 border-t-accent-pink rounded-full animate-spin" />
              <ChefHat className="absolute inset-0 m-auto text-accent-pink animate-pulse" size={32} />
            </div>
            <h3 className="text-2xl font-black tracking-tight animate-pulse uppercase tracking-[0.2em]">Crafting Recipe</h3>
          </motion.div>
        )}

        {recipeData && (
          <motion.div
            key="recipe"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="premium-card p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none">
              <Utensils size={300} />
            </div>

            <div className="flex flex-wrap gap-4 mb-16">
               <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                  <Timer size={14} className="text-accent-pink"/> <span className="text-[10px] font-black uppercase tracking-widest">35 Mins</span>
               </div>
               <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                  <Users size={14} className="text-accent-pink"/> <span className="text-[10px] font-black uppercase tracking-widest">2 Servings</span>
               </div>
            </div>

            <div className="max-w-3xl mx-auto">
              {formatRecipe(recipeData.recipe)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RecipeGenerator;
