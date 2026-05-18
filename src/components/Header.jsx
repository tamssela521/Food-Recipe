import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChefHat, Compass, Utensils, Sparkles, Heart, User, HelpCircle } from 'lucide-react'; 
import { motion } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Safe Icon Mapping
  const iconMap = {
    Compass: Compass,
    Utensils: Utensils,
    Sparkles: Sparkles,
  };

  // Animation Variants
  const navContainer = {
    hidden: { opacity: 0, y: -8 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const navItem = {
    hidden: { y: -8, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-[100] transition-all duration-700 ease-in-out ${
        scrolled 
          ? "bg-black/60 backdrop-blur-xl py-2.5 border-b border-white/[0.05]" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* --- LUXURY LOGO (SYNCED HOVER & COLOR CHANGE) --- */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }}
          whileHover="hover" // Pure group ke hover ko control karne ke liye
          className="cursor-pointer"
        >
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <motion.div 
                variants={{
                  initial: { rotate: 0, scale: 1 },
                  hover: { rotate: 15, scale: 1.05 }
                }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-xl text-black relative z-10 shadow-[0_0_15px_rgba(234,88,12,0.2)] group-hover:shadow-[0_0_25px_rgba(234,88,12,0.4)] transition-all duration-300"
              >
                <ChefHat size={18} strokeWidth={2.5} />
              </motion.div>
              <div className="absolute inset-0 bg-orange-500 blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
            </div>
            
            <div className="flex flex-col text-left">
              {/* NEXFLOW Text */}
              <span className="text-xl font-black tracking-tighter text-white italic leading-none group-hover:text-orange-500 transition-colors duration-300">
                NEXFLOW
              </span>
              
              {/* KITCHEN Text (Ab Default mein nazar aayega aur Hover par Orange hoga) */}
              <motion.span 
                variants={{
                  initial: { letterSpacing: "0.4em", color: "#94a3b8" }, // Clear Slate-400 (Silver/White) color default mein
                  hover: { letterSpacing: "0.45em", color: "#f97316" }   // Smooth Orange color hover par
                }}
                transition={{ duration: 0.3 }}
                className="text-[9px] font-black uppercase mt-1 block"
              >
                Kitchen
              </motion.span>
            </div>
          </Link>
        </motion.div>

        {/* --- CENTER NAV (COMPACT PILLS) --- */}
        <motion.nav 
          variants={navContainer} 
          initial="hidden" 
          animate="show"
          className="hidden md:flex items-center gap-1 bg-white/[0.02] border border-white/[0.08] p-1 rounded-full backdrop-blur-md"
        >
          {[
            { name: 'Explore', path: '/', icon: 'Compass' },
            { name: 'Recipes', path: '/recipes', icon: 'Utensils' },
            { name: 'Masters', path: '/masters', icon: 'Sparkles' }
          ].map((item) => {
            const IconComponent = iconMap[item.icon] || HelpCircle;
            return (
              <motion.div key={item.name} variants={navItem}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => 
                    `relative px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 group ${
                      isActive ? "text-black" : "text-white/60 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div 
                          layoutId="activeNav"
                          className="absolute inset-0 bg-white shadow-[0_2px_10px_rgba(255,255,255,0.15)] rounded-full"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <IconComponent 
                          size={13} 
                          strokeWidth={2.5}
                          className={isActive ? "text-black" : "group-hover:text-orange-500 transition-colors"}
                        />
                        {item.name}
                      </span>
                    </>
                  )}
                </NavLink>
              </motion.div>
            );
          })}
        </motion.nav>

        {/* --- ACTION SUITE (PROFESSIONAL SIZE) --- */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }} 
          className="flex items-center gap-3"
        >
          {/* Heart Button */}
          <motion.button 
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 text-white/50 hover:text-orange-500 bg-white/[0.02] border border-white/[0.08] rounded-xl transition-colors relative group"
          >
            <Heart size={16} className="group-hover:fill-orange-500 transition-all duration-300" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-orange-500 rounded-full border border-black" />
          </motion.button>

          {/* Guest Chef Link */}
          <Link to="/guest-chef">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 pl-1.5 pr-4 py-1 bg-gradient-to-r from-orange-500/5 via-transparent to-transparent border border-white/[0.08] rounded-xl group cursor-pointer hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-black shadow-md shadow-orange-500/10">
                  <User size={15} strokeWidth={2.5} />
                </div>
              </div>
              
              <div className="hidden lg:flex flex-col items-start text-left">
                <div className="flex items-center gap-1">
                  <div className="w-1 h-1 bg-orange-500 rounded-full animate-pulse" />
                  <span className="text-[8px] font-black text-orange-500 uppercase tracking-widest leading-none">Guest</span>
                </div>
                <span className="text-xs font-bold text-white/90 tracking-tight transition-colors group-hover:text-orange-400">Sophia</span>
              </div>
            </motion.div>
          </Link>
        </motion.div>

      </div>
    </header>
  );
};

export default Header;