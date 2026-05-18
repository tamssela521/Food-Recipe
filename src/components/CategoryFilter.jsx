import React from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = ['All', 'Pizza', 'Burgers', 'Desserts'];

const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="w-full overflow-x-auto select-none py-1 flex items-center justify-start md:justify-center [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex items-center gap-2">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.18em] transition-all duration-300 border ${
                isActive 
                  ? 'border-transparent' 
                  : 'border-white/[0.03] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10 text-white/50 hover:text-white'
              }`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {/* Premium Active Fluid Background Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 bg-orange-500 shadow-lg shadow-orange-500/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  style={{ originY: '0px' }} // Smooth scaling fixed for performance
                />
              )}
              
              {/* Text Layer with explicit spacing */}
              <span 
                className={`relative z-10 block transition-colors duration-300 ${
                  isActive ? 'text-black' : ''
                }`}
              >
                {category}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;