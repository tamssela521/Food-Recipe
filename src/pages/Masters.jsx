import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, Award, ChefHat, Flame, Star, Sparkles, 
  Globe, Users, TrendingUp, Compass, Layers, Lightbulb, 
  ClipboardCheck, HelpCircle, ChevronDown, X, Send, Check
} from 'lucide-react';

// Optimized Masters Data
const MASTERS_DATA = [
  {
    id: 1,
    name: 'Tamseela Noreen',
    role: 'Executive Head Chef',
    bio: 'Specialist in gourmet cuisine and aesthetic food styling with a focus on modern fusion.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
    stats: { recipes: '50+', exp: '10y' }
  },
  {
    id: 2,
    name: 'Rubab Asraf',
    role: 'Culinary Director',
    bio: 'Expert in traditional flavors with a modern twist, bringing heritage to the NexFlow Kitchen.',
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
    stats: { recipes: '40+', exp: '8y' }
  }
];

// FIXED: Saffron Infused Risotto image link has been replaced with a premium active URL
const SIGNATURE_DISHES = [
  { id: 1, name: "Truffle Glazed Ribeye", chef: "Chef Tamseela", rating: "5.0", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" },
  { id: 2, name: "Saffron Infused Risotto", chef: "Chef Rubab", rating: "4.9", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500" },
  { id: 3, name: "Deconstructed Lava Entremet", chef: "Chef Tamseela", rating: "5.0", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" }
];

const LAB_STEPS = [
  { id: '01', title: "Flavor Synthesis", icon: Lightbulb, desc: "Deconstructing core food compounds to discover unexpected botanical pairings." },
  { id: '02', title: "Metric Calibration", icon: Layers, desc: "Analyzing macro distributions, precise thermal responses, and absolute moisture retention." },
  { id: '03', title: "Artistic Geometry", icon: Compass, desc: "Drafting visual schematics on plate structure, negative spaces, and color contrasts." },
  { id: '04', title: "Guild Certification", icon: ClipboardCheck, desc: "A rigorous validation loop checked and cleared by our executive board before launch." }
];

const FAQ_ITEMS = [
  { q: "How are NexFlow recipes formulated?", a: "Every single recipe undergoes a 4-tier evaluation structure inside our culinary labs, checking for thermodynamic scaling, global availability of premium grade components, and chemical balance." },
  { q: "Can home chefs accurately duplicate these masterpieces?", a: "Absolutely. We supply micro-level gram specifications, optimal ambient temperature parameters, and step-by-step physical engineering blueprints tailored for state-of-the-art residential kitchens." },
  { q: "Do the Masters provide private masterclasses?", a: "Yes, our executive artisans periodically host digital symposiums and private interactive sessions dedicated to the guild's inner circle members." }
];

// Animation Variants
const fadeInUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const Masters = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', exp: '1-3 Years', bio: '' });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: '', email: '', exp: '1-3 Years', bio: '' });
    }, 2500);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-32 bg-[#030712] text-white overflow-hidden selection:bg-orange-500 selection:text-white">
      
      {/* Dynamic Animated Ambient Spotlights */}
      <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-orange-600 to-transparent blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[35%] left-[-15%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-amber-500 to-transparent blur-[130px] pointer-events-none" 
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* HERO SECTION */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, ease: "easeOut" }} 
          className="text-center md:text-left mb-24"
        >
          <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
            <ChefHat size={16} className="text-orange-500 animate-bounce" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Culinary Artisans</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-500">Masters</span>
          </h1>
        </motion.div>

        {/* METRICS TICKER */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-28 bg-white/[0.02] border border-white/[0.05] p-6 rounded-3xl backdrop-blur-xl shadow-2xl"
        >
          {[
            { icon: Globe, val: "140+", label: "Global Regions", color: "text-orange-500" },
            { icon: Users, val: "240K", label: "Active Cooks", color: "text-amber-500" },
            { icon: Award, val: "12", label: "Elite Medals", color: "text-orange-500" },
            { icon: TrendingUp, val: "99.4%", label: "Rating Ratio", color: "text-amber-500" }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                variants={fadeInUpVariants}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.02)" }}
                key={i} 
                className={`text-center p-4 ${i !== 3 ? 'md:border-r border-white/[0.05]' : ''} transition-all duration-300 rounded-xl`}
              >
                <Icon className={`${stat.color} mx-auto mb-2`} size={20} />
                <p className="text-3xl font-black tracking-tight">{stat.val}</p>
                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CHEF GRIDS */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-32"
        >
          {MASTERS_DATA.map((master) => (
            <motion.div 
              variants={fadeInUpVariants}
              whileHover={{ y: -8 }}
              key={master.id} 
              className="group relative bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] hover:border-orange-500/30 rounded-[2.5rem] p-8 md:p-10 transition-all duration-500 shadow-2xl backdrop-blur-sm"
            >
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="relative flex-shrink-0">
                  <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-b from-white/20 to-transparent group-hover:from-orange-500/60 overflow-hidden shadow-xl transition-all duration-500">
                    <img src={master.img} alt={master.name} className="w-full h-full rounded-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                  </div>
                </div>
                <div className="text-center sm:text-left flex-grow">
                  <h2 className="text-3xl font-extrabold text-slate-100 group-hover:text-orange-400 transition-colors duration-300">{master.name}</h2>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1.5 mb-4">
                    <CheckCircle size={12} className="text-orange-500" />
                    <span className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.25em]">{master.role}</span>
                  </div>
                  <p className="text-slate-400 text-xs italic mb-6 leading-relaxed">"{master.bio}"</p>
                  <div className="flex gap-6 bg-white/[0.02] border border-white/[0.05] p-4 rounded-2xl w-fit mx-auto sm:mx-0 shadow-inner">
                    <div><p className="text-slate-100 font-black text-xl">{master.stats.recipes}</p><p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Recipes</p></div>
                    <div className="w-[1px] h-6 bg-white/10 align-self-center" />
                    <div><p className="text-slate-100 font-black text-xl">{master.stats.exp}</p><p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Experience</p></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* PROCESS SECTION */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-500">Methodology</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1">The Culinary Lab Process</h2>
          </div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {LAB_STEPS.map((step) => {
              const IconComp = step.icon;
              return (
                <motion.div 
                  variants={fadeInUpVariants}
                  whileHover={{ scale: 1.03, borderColor: "rgba(249,115,22,0.3)" }}
                  key={step.id} 
                  className="bg-white/[0.01] border border-white/[0.04] p-6 rounded-3xl flex flex-col justify-between transition-colors hover:bg-white/[0.02] shadow-lg backdrop-blur-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-white/[0.03] rounded-2xl border border-white/10 text-orange-500 shadow-md">
                        <IconComp size={20} />
                      </div>
                      <span className="text-xs font-black text-slate-600 tracking-wider">{step.id}</span>
                    </div>
                    <h3 className="text-base font-bold mb-2 text-slate-200 tracking-tight">{step.title}</h3>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* SIGNATURE MASTERPIECES */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">Curated Exhibitions</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1">Signature Masterpieces</h2>
            </div>
          </div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SIGNATURE_DISHES.map((dish) => (
              <motion.div 
                variants={fadeInUpVariants}
                whileHover={{ y: -6 }}
                key={dish.id} 
                className="group bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.04] rounded-3xl overflow-hidden transition-all duration-500 shadow-xl"
              >
                <div className="h-52 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-amber-400 px-2.5 py-1 rounded-xl text-[10px] font-black flex items-center gap-1 z-20 border border-white/10">
                    <Star size={10} fill="currentColor" /> {dish.rating}
                  </div>
                </div>
                <div className="p-5 relative z-20 bg-[#030712]/90 backdrop-blur-sm border-t border-white/[0.02]">
                  <span className="text-[8px] uppercase tracking-widest font-black text-orange-400">{dish.chef}</span>
                  <h3 className="text-sm font-bold text-slate-200 mt-1 group-hover:text-white transition-colors">{dish.name}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* FAQ ACCORDION */}
        <div className="mb-32 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle size={26} className="text-orange-500 mx-auto mb-2 animate-pulse" />
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">Frequently Shared Inquiries</h2>
          </div>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <div key={index} className="bg-white/[0.01] border border-white/[0.04] rounded-2xl overflow-hidden backdrop-blur-md transition-colors hover:bg-white/[0.02]">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer focus:outline-none">
                  <span className="text-xs md:text-sm font-bold text-slate-200">{item.q}</span>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform duration-300 ${openFaq === index ? "rotate-180 text-orange-500" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: "auto", opacity: 1, transition: { height: { duration: 0.3 }, opacity: { duration: 0.25 } } }} 
                      exit={{ height: 0, opacity: 0, transition: { height: { duration: 0.25 }, opacity: { duration: 0.2 } } }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs text-slate-400 border-t border-white/[0.02] leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* CALL TO ACTION (CTA PANEL) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }}
          className="relative bg-linear-to-br from-orange-600/[0.1] via-amber-600/[0.04] to-transparent border border-white/[0.06] p-12 rounded-[2.5rem] text-center overflow-hidden shadow-2xl mb-12"
        >
          <Flame size={32} className="text-orange-500 mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight max-w-md mx-auto leading-tight">Have a Passion for High-End Cooking?</h2>
          <p className="text-slate-400 text-xs md:text-sm max-w-sm mx-auto mt-3 mb-8 leading-relaxed">Join the NexFlow guild. Collaborate with elite masters, build high-metric menus, and showcase your expertise globally.</p>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-white hover:bg-orange-600 text-black hover:text-white px-8 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-orange-600/20 cursor-pointer active:scale-95"
          >
            Apply to Join the Kitchen
          </button>
        </motion.div>

        {/* BOTTOM MATRIX IMAGE BLOCK */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative group bg-[#0b0f19]"
        >
          <div className="absolute inset-0 bg-linear-to-t from-[#030712] via-transparent to-transparent opacity-80 z-10 pointer-events-none" />
          <img 
            src="watermarked_img_10272322952891699785.png" 
            alt="NexFlow Kitchen Laboratory Pipeline Dashboard System" 
            className="w-full h-auto object-cover max-h-120 opacity-75 group-hover:opacity-90 group-hover:scale-[1.02] transition-all duration-700 ease-out grayscale-[30%] group-hover:grayscale-[0%]"
          />
          <div className="absolute bottom-6 left-8 right-8 z-20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <p className="text-[9px] font-black tracking-[0.25em] text-orange-400 uppercase">Operational Pipeline</p>
              <h4 className="text-base font-bold text-white">NexFlow Kitchen Matrix Grid v2026</h4>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] text-slate-400 font-bold uppercase tracking-wider backdrop-blur-sm">
              Live Core Interface
            </div>
          </div>
        </motion.div>

      </div>

      {/* PREMIUM GLASSMORPHISM MODAL APPLICATION SYSTEM */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }} 
              animate={{ scale: 1, y: 0, transition: { type: "spring", damping: 25, stiffness: 300 } }} 
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#0b0f19]/95 border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

              <button 
                onClick={() => setIsModalOpen(false)} 
                className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              {!isSubmitted ? (
                <>
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-orange-500 mb-1">
                      <Sparkles size={14} className="animate-spin" style={{ animationDuration: '4s' }} />
                      <span className="text-[9px] font-black uppercase tracking-widest">NexFlow Guild Application</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-white">Join The Culinary Grid</h3>
                    <p className="text-slate-400 text-xs mt-1">Submit your parameters to connect with executive masters.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Full Name</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleInputChange} placeholder="e.g., Chef Daniyal" className="w-full bg-white/[0.03] border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all focus:bg-white/[0.05]" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Email Architecture</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="yourname@domain.com" className="w-full bg-white/[0.03] border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all focus:bg-white/[0.05]" />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Experience Tier</label>
                      <select name="exp" value={formData.exp} onChange={handleInputChange} className="w-full bg-[#0b0f19] border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all appearance-none cursor-pointer">
                        <option value="1-3 Years">1-3 Years (Rising Artisan)</option>
                        <option value="4-7 Years">4-7 Years (Elite Craftsman)</option>
                        <option value="8+ Years">8+ Years (Master Level)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Short Bio / Philosophy</label>
                      <textarea name="bio" rows="3" value={formData.bio} onChange={handleInputChange} placeholder="Describe your aesthetic core or signature culinary style..." className="w-full bg-white/[0.03] border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all resize-none focus:bg-white/[0.05]" />
                    </div>

                    <button type="submit" className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black text-[10px] uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-orange-600/10 active:scale-98 mt-2">
                      Transmit Application <Send size={12} />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                    <Check size={28} />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-white">Transmission Successful</h3>
                  <p className="text-slate-400 text-xs mt-2 max-w-xs leading-relaxed">
                    Your credentials have been securely routed to <span className="text-orange-500 font-bold">Chef Tamseela</span> and the board members. Expect a sync soon.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Masters;