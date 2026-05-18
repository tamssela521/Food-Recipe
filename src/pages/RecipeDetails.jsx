import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Flame, Users, Check, Sparkles, Trophy, ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';

// 6 Elite Recipes Data 
const recipesData = [
  { 
    id: 1, 
    title: "Classic Beef Burger", 
    cal: "550", time: "15 mins", rating: "4.9", servings: "2", level: "Easy",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    steps: [
      "High-quality beef mince ko patty ki shape dein aur halka sa namak aur kali mirch lagayein.",
      "Pan ya grill ko tez aanch par garam karein aur patty ko dono taraf se 3-4 minute tak pakaayein.",
      "Burger buns ko halka sa makhkan laga kar toast karein aur cheddar cheese ko patty par melt hone dein.",
      "Signature NexFlow sauce lagayein, lettuce aur tomato rakein aur burger ko assemble karke serve karein."
    ]
  },
  { 
    id: 2, 
    title: "Cheesy Pizza Margherita", 
    cal: "720", time: "25 mins", rating: "4.8", servings: "4", level: "Medium",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    steps: [
      "Pizza dough ko smoothly rolling pin se phelaayein aur pizza stone ya tray par rakhein.",
      "Fresh tomato puree mein garlic aur basil mila kar sauce taiyar karein aur dough par phela dein.",
      "Fresh Mozzarella cheese ke tukde aur olive oil ki kuch boondein upar se daalein.",
      "Oven ko maximum heat par preheat karein aur pizza ko 10-12 minute tak golden crust hone tak bake karein."
    ]
  },
  { 
    id: 3, 
    title: "Creamy White Alfredo Pasta", 
    cal: "480", time: "20 mins", rating: "4.9", servings: "1", level: "Easy",
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
    steps: [
      "Fettuccine pasta ko namak wale ubalte hue paani mein al dente (halka sakht) boil kar lein.",
      "Ek pan mein makhkan garam karke garlic saute karein, phir heavy cream aur parmesan cheese shamil karein.",
      "Sauce ko dheemi aanch par pakaayein jab tak woh thick aur creamy na ho jaye.",
      "Boil kiya hua pasta sauce mein mix karein aur upar se fresh parsley aur black pepper chidakh dein."
    ]
  },
  { 
    id: 4, 
    title: "Rustic Garlic Chicken", 
    cal: "610", time: "35 mins", rating: "4.7", servings: "3", level: "Hard",
    img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800",
    steps: [
      "Chicken breasts ko garlic paste, olive oil, rosemary, aur lemon juice ke sath 20 minute marinate karein.",
      "Pan mein olive oil garam karke chicken ko dono taraf se seared golden brown karein.",
      "Bache hue marination aur chicken stock ko pan mein daal kar dheemi aanch par cover karke pakaayein.",
      "Jab chicken naram ho jaye toh sauce ko reduce karein aur roasted vegetables ke sath serve karein."
    ]
  },
  { 
    id: 5, 
    title: "Royal Saffron Gulab Jamun", 
    cal: "380", time: "30 mins", rating: "5.0", servings: "5", level: "Medium",
    img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800",
    steps: [
      "Khoya, thoda sa maida, aur baking powder ko mila kar ek soft aur smooth dough taiyar karein.",
      "Dough ke chote chote balls banayein, dhyan rahe ke unme koi cracks (dararein) na hon.",
      "Doosri taraf paani, cheeni, aur saffron (zafran) daal kar ek taar ki chaashni (syrup) bana lein.",
      "Gulab jamun ko bilkul dheemi aanch par ghee mein fry karein aur garam chaashni mein 2 ghante ke liye duba dein."
    ]
  },
  { 
    id: 6, 
    title: "Molten Chocolate Lava Cake", 
    cal: "450", time: "18 mins", rating: "4.9", servings: "2", level: "Medium",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
    steps: [
      "Dark chocolate aur makhkan (butter) ko double boiler par smoothly melt kar lein.",
      "Anday aur cheeni ko achi tarah whisk karein, phir usme melted chocolate aur thoda sa maida fold karein.",
      "Ramekin molds ko butter aur cocoa powder se coat karein aur batter usme daal dein.",
      "Preheated oven mein exactly 8-10 minute bake karein taake bahi crust bane aur andar se chocolate lava behta rahe."
    ]
  }
];

const RecipeDetails = () => {
  const { id } = useParams();
  const [completedSteps, setCompletedSteps] = useState({});
  
  const recipe = recipesData.find((r) => r.id === parseInt(id));

  // Fix: Naya page khulne par automatic screen top par scroll ho jaye
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex flex-col items-center justify-center p-6">
        <p className="text-slate-500 text-xs font-semibold tracking-wide mb-4 uppercase">Masterpiece Not Found</p>
        <Link to="/" className="bg-white text-black px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all duration-300">
          Back to Kitchen
        </Link>
      </div>
    );
  }

  // Checkbox functionality for interactive feel
  const toggleStep = (index) => {
    setCompletedSteps(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-white overflow-hidden pb-32">
      {/* Luxury Radial Light Flares */}
      <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-b from-orange-600/[0.08] to-transparent blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-500/[0.03] to-transparent blur-[120px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 pt-24 relative z-10">
        
        {/* Back Navigation Bar */}
        <div className="flex items-center justify-between mb-8 border-b border-white/[0.03] pb-4">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-orange-500 text-[10px] font-black uppercase tracking-widest transition-colors duration-300 group">
            <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Showcase
          </Link>
          <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest flex items-center gap-1">
            <ChefHat size={11} className="text-orange-500" /> NexFlow Recipe Suite
          </div>
        </div>

        {/* --- HERO IMAGE BANNER (SLEEK & CRISP) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative h-[260px] md:h-[350px] w-full rounded-2xl overflow-hidden mb-10 border border-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          <img src={recipe.img} className="w-full h-full object-cover scale-102 brightness-[70%]" alt={recipe.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/10 to-transparent"></div>
          
          {/* Title & Badge Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-1.5 bg-orange-600/10 border border-orange-500/30 backdrop-blur-md px-2.5 py-1 rounded-md mb-2.5 w-fit">
              <Trophy size={10} className="text-orange-500" />
              <span className="text-[8px] font-black tracking-[0.15em] uppercase text-orange-400">{recipe.level} Tier</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight uppercase leading-tight max-w-xl text-white drop-shadow-md">
              {recipe.title}
            </h1>
          </div>
        </motion.div>

        {/* --- PREMIUM METRICS HUB (COMPACTED CARDS) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-3 gap-3 bg-white/[0.01] p-3 rounded-xl border border-white/[0.03] text-center mb-10 text-xs text-slate-400 shadow-inner"
        >
          <div className="flex flex-col items-center justify-center py-2 border-r border-white/[0.03]">
            <Clock size={13} className="text-orange-500 mb-1" />
            <span className="text-[8px] tracking-widest text-slate-600 uppercase font-black mb-0.5">Duration</span>
            <span className="font-extrabold text-slate-200 tracking-wide text-xs">{recipe.time}</span>
          </div>
          <div className="flex flex-col items-center justify-center py-2 border-r border-white/[0.03]">
            <Flame size={13} className="text-amber-500 mb-1" />
            <span className="text-[8px] tracking-widest text-slate-600 uppercase font-black mb-0.5">Energy</span>
            <span className="font-extrabold text-slate-200 tracking-wide text-xs">{recipe.cal} Kcal</span>
          </div>
          <div className="flex flex-col items-center justify-center py-2">
            <Users size={13} className="text-orange-500 mb-1" />
            <span className="text-[8px] tracking-widest text-slate-600 uppercase font-black mb-0.5">Yield</span>
            <span className="font-extrabold text-slate-200 tracking-wide text-xs">{recipe.servings} Serves</span>
          </div>
        </motion.div>

        {/* --- PREPARATION CARD (SMALLER & COMPACT) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-gradient-to-b from-white/[0.02] to-transparent rounded-2xl p-5 md:p-6 border border-white/[0.03] shadow-[0_4px_40px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-black tracking-widest uppercase text-slate-300 flex items-center gap-2">
              <span className="w-1 h-3.5 bg-orange-600 rounded-full inline-block"></span> Creation Process
            </h2>
            <span className="text-[9px] font-bold text-slate-500 tracking-wider">
              {Object.keys(completedSteps).filter(k => completedSteps[k]).length}/{recipe.steps.length} Done
            </span>
          </div>
          
          <div className="space-y-3">
            {recipe.steps.map((stepText, index) => {
              const isDone = completedSteps[index];
              return (
                <motion.div 
                  onClick={() => toggleStep(index)}
                  key={index} 
                  className={`flex gap-4 items-start p-4 border rounded-xl transition-all duration-300 cursor-pointer group select-none ${
                    isDone 
                      ? "bg-orange-600/[0.02] border-orange-500/20 shadow-[0_0_15px_rgba(234,88,12,0.02)]" 
                      : "bg-white/[0.01] border-white/[0.02] hover:border-white/[0.06] hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Premium Number / Check Circle */}
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 transition-all duration-300 border ${
                    isDone 
                      ? "bg-orange-600 text-white border-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.4)]" 
                      : "bg-white/[0.02] border-white/[0.05] text-slate-400 group-hover:text-orange-500 group-hover:border-orange-500/40"
                  }`}>
                    {isDone ? <Check size={10} strokeWidth={3} /> : index + 1}
                  </div>

                  <div className="space-y-0.5 pt-0.5">
                    <h4 className={`text-[8px] font-black tracking-widest uppercase transition-colors duration-300 ${
                      isDone ? "text-orange-400" : "text-slate-600 group-hover:text-orange-500/70"
                    }`}>
                      Phase 0{index + 1}
                    </h4>
                    <p className={`text-xs font-medium leading-relaxed transition-all duration-300 ${
                      isDone ? "text-slate-500 line-through decoration-orange-500/30" : "text-slate-300 group-hover:text-white"
                    }`}>
                      {stepText}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default RecipeDetails;