import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CategoryFilter from '../components/CategoryFilter';
import * as Icons from 'lucide-react';

const ALL_RECIPES = [
  // --- PIZZA CATEGORY ---
  { 
    id: 1, 
    name: 'Royal Margherita', 
    category: 'Pizza', 
    time: '20 min', 
    level: 'Easy', 
    img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500', 
    desc: 'Classic Italian masterpiece with premium fresh mozzarella, rich tomato reduction, and fresh basil.',
    ingredients: ['Fresh Mozzarella (200g)', 'San Marzano Tomato Sauce', 'Fresh Basil Leaves', 'Extra Virgin Olive Oil', 'Hand-stretched Dough'],
    steps: ['Roll out the dough on a floured surface.', 'Spread a thin layer of tomato sauce evenly.', 'Top with fresh mozzarella slices and a drizzle of olive oil.', 'Bake at 250°C for 8-10 minutes until golden and crisp.', 'Garnish with fresh basil leaves before serving.']
  },
  { 
    id: 2, 
    name: 'Artisan Pepperoni', 
    category: 'Pizza', 
    time: '25 min', 
    level: 'Medium', 
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500', 
    desc: 'Hand-stretched dough topped with smoky, crisp-edged pepperoni slices and hot honey infusion.',
    ingredients: ['Smoked Pepperoni Slices', 'Mozzarella Cheese', 'Spicy Tomato Marinara', 'Hot Honey Drizzle', 'Pizza Crust'],
    steps: ['Preheat your oven to max temperature.', 'Apply marinara sauce and a heavy layer of cheese.', 'Arrange pepperoni slices closely across the surface.', 'Bake until the pepperoni edges turn perfectly crisp.', 'Remove from oven and immediately drizzle with hot honey.']
  },
  { 
    id: 3, 
    name: 'Truffle Mushroom', 
    category: 'Pizza', 
    time: '30 min', 
    level: 'Hard', 
    img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=500', 
    desc: 'Earthy wild mushrooms layered with exquisite white truffle oil and aged parmesan cheese.',
    ingredients: ['Wild Porcini Mushrooms', 'White Truffle Oil', 'Aged Parmesan', 'Fontina Cheese', 'Garlic White Sauce'],
    steps: ['Sauté wild mushrooms with garlic until moisture evaporates.', 'Spread garlic white sauce onto the premium dough base.', 'Layer with Fontina cheese and top with sautéed mushrooms.', 'Bake until crust is deep golden brown.', 'Finish with fresh shaved parmesan and truffle oil drops.']
  },

  // --- BURGERS CATEGORY ---
  { 
    id: 4, 
    name: 'Smoky Beef Burger', 
    category: 'Burgers', 
    time: '35 min', 
    level: 'Medium', 
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500', 
    desc: 'Flame-grilled prime beef patty topped with smoked cheddar, caramelized onions, and house secret sauce.',
    ingredients: ['Prime Beef Patty (200g)', 'Smoked Cheddar', 'Caramelized Onions', 'Brioche Bun', 'House BBQ Sauce'],
    steps: ['Sear the beef patty on a smoking hot cast-iron skillet (3-4 mins each side).', 'Place cheddar cheese on the patty during the last minute to melt.', 'Toast brioche buns with a touch of butter.', 'Assemble with BBQ sauce, patty, and sweet caramelized onions.', 'Serve hot with a side of crisp sea-salt fries.']
  },
  { 
    id: 5, 
    name: 'Double Cheese Crunch', 
    category: 'Burgers', 
    time: '30 min', 
    level: 'Easy', 
    img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=500', 
    desc: 'Crispy crust burger loaded with double layers of melted cheese and crunchy house pickles.',
    ingredients: ['Double Beef Smash Patties', 'American Cheese (2 Slices)', 'Dill Pickles', 'Crispy Onions', 'Secret Burger Sauce'],
    steps: ['Smash patties ultra-thin on the griddle for maximum crispy edges.', 'Season generously with salt and pepper.', 'Stack patties with cheese sheets melting in between.', 'Spread secret sauce on both top and bottom toasted buns.', 'Add pickles, crispy onions, and press the burger gently together.']
  },
  { 
    id: 6, 
    name: 'Zesty Jalapeño Chicken', 
    category: 'Burgers', 
    time: '25 min', 
    level: 'Easy', 
    img: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?q=80&w=500', 
    desc: 'Spicy buttermilk fried chicken breast paired with creamy jalapeño lime sauce.',
    ingredients: ['Chicken Breast', 'Buttermilk & Flour coating', 'Slices of Jalapeños', 'Pepper Jack Cheese', 'Spicy Mayo Sauce'],
    steps: ['Marinate chicken breast in buttermilk, then dredge in seasoned flour.', 'Deep fry chicken until golden brown and super crispy.', 'Melt pepper jack cheese on top of the warm chicken.', 'Toast the burger buns and spread spicy mayo.', 'Assemble with crispy chicken, fresh lettuce, and jalapeño slices.']
  },

  // --- DESSERTS CATEGORY ---
  { 
    id: 7, 
    name: 'Velvet Chocolate Cake', 
    category: 'Desserts', 
    time: '50 min', 
    level: 'Hard', 
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500', 
    desc: 'Rich, dense dark chocolate cake layers with silky smooth premium ganache frosting.',
    ingredients: ['Belgian Dark Chocolate (70%)', 'Dutch Process Cocoa', 'Heavy Cream', 'Organic Espresso Powder', 'Pastry Flour'],
    steps: ['Whisk dry ingredients with espresso powder to enhance chocolate notes.', 'Mix wet ingredients and fold into dry mixture gently.', 'Bake at 180°C for 30-35 minutes until toothpick comes out clean.', 'Prepare dark chocolate ganache by melting chocolate into hot cream.', 'Let cake cool entirely before layering with silky ganache.']
  },
  { 
    id: 8, 
    name: 'Golden Honey Waffles', 
    category: 'Desserts', 
    time: '15 min', 
    level: 'Easy', 
    img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=500', 
    desc: 'Light, crispy Belgian waffles drizzled with organic honey and fresh berries.',
    ingredients: ['Waffle Batter Mix', 'Organic Pure Honey', 'Fresh Blueberries & Strawberries', 'Unsalted Butter', 'Maple Syrup'],
    steps: ['Preheat your premium waffle iron maker.', 'Pour the smooth batter mix into the iron mold evenly.', 'Cook for 4-5 minutes until steam stops rising and edges are crisp.', 'Plate the hot waffles and drop a cube of unsalted butter.', 'Drizzle heavily with organic honey and decorate with fresh berries.']
  },
  { 
    id: 9, 
    name: 'Berry Bliss Cheesecake', 
    category: 'Desserts', 
    time: '40 min', 
    level: 'Medium', 
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=500', 
    desc: 'Creamy New York style cheesecake with a vibrant, tangy mixed-berry compote.',
    ingredients: ['Cream Cheese (400g)', 'Graham Cracker Crumbs', 'Melted Butter', 'Mixed Berry Compote', 'Sour Cream'],
    steps: ['Mix cracker crumbs with melted butter and press firmly into a springform pan base.', 'Beat the cream cheese, sugar, and sour cream until perfectly velvety.', 'Pour the cream mixture onto the crust base.', 'Bake using a water bath at 160°C for 50-60 minutes.', 'Chill in the fridge overnight, then spread thick berry compote before slicing.']
  },
  { 
    id: 10, 
    name: 'Classic Tiramisu', 
    category: 'Desserts', 
    time: '45 min', 
    level: 'Medium', 
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=500', 
    desc: 'Espresso-soaked ladyfingers delicately layered with whipped mascarpone cream.',
    ingredients: ['Mascarpone Cheese', 'Ladyfinger Biscuits', 'Strong Brewed Espresso', 'Cocoa Powder', 'Egg Yolks & Sugar'],
    steps: ['Whisk egg yolks with sugar, then fold into the smooth mascarpone cheese.', 'Dip ladyfinger biscuits into cooled espresso very quickly (do not soak completely).', 'Line the bottom of a glass serving dish with biscuits.', 'Spread half of the rich mascarpone cream mixture over them.', 'Repeat layer, chill for 4 hours, and dust generously with dark cocoa powder.']
  },
  { 
    id: 11, 
    name: 'Caramel Macarons', 
    category: 'Desserts', 
    time: '60 min', 
    level: 'Hard', 
    img: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?q=80&w=500', 
    desc: 'Delicate French almond macaron shells filled with salted caramel buttercream.',
    ingredients: ['Almond Flour', 'Powdered Sugar', 'Egg Whites', 'Salted Caramel Sauce', 'Buttercream Filling'],
    steps: ['Sift almond flour and powdered sugar twice to ensure absolute smoothness.', 'Whip egg whites to stiff peaks, creating a glossy French meringue.', 'Gently fold dry ingredients into meringue using the macaronage technique.', 'Pipe small circles onto parchment paper and let them sit for 30 minutes to form a skin.', 'Bake at 150°C for 14 minutes, let cool, and pipe salted caramel filling between shells.']
  },
  { 
    id: 12, 
    name: 'French Vanilla Soufflé', 
    category: 'Desserts', 
    time: '35 min', 
    level: 'Hard', 
    img: 'https://images.unsplash.com/photo-1470124122822-d284d4a99d0e?q=80&w=500', 
    desc: 'Perfectly risen, airy soufflé infused with pure Madagascar vanilla bean.',
    ingredients: ['Madagascar Vanilla Bean', 'Whole Milk', 'Egg Whites & Yolks', 'Castor Sugar', 'Butter (for ramekins)'],
    steps: ['Brush ramekin molds upward with butter and coat sides completely with sugar.', 'Make a thick pastry cream base using milk, yolks, and vanilla bean seeds.', 'Whip egg whites to soft peaks with sugar.', 'Gently fold the whipped whites into the vanilla pastry cream in three batches.', 'Fill ramekins to the top, wipe rims clean, and bake instantly at 190°C for 12-15 minutes.']
  }
];

const Recipes = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filteredRecipes = activeCategory === 'All' 
    ? ALL_RECIPES 
    : ALL_RECIPES.filter(recipe => recipe.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#050505] text-white overflow-x-hidden antialiased">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Page Header */}
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-orange-500 font-black tracking-[0.4em] text-[10px] uppercase block mb-2">
              Premium Culinary Experience
            </span>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
              Master <br /> <span className="text-orange-500">Collection</span>
            </h1>
          </motion.div>
        </header>

        {/* Categories Bar */}
        <div className="sticky top-16 z-30 py-4 bg-[#050505]/90 backdrop-blur-xl -mx-4 px-4 md:-mx-6 md:px-6 mb-10 border-y border-white/5">
          <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </div>

        {/* Recipes Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
          <AnimatePresence mode='popLayout'>
            {filteredRecipes.map((recipe) => (
              <motion.div
                key={recipe.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedRecipe(recipe)}
                className="group cursor-pointer flex flex-col bg-[#0b0b0b]/40 border border-white/[0.03] hover:border-orange-500/20 rounded-[2rem] p-3 transition-all duration-500 hover:bg-[#0e0e0e]/90 shadow-2xl hover:shadow-orange-500/[0.02]"
              >
                <div>
                  {/* Image Section */}
                  <div className="relative aspect-[3/4] rounded-[1.6rem] overflow-hidden bg-white/5 mb-3.5 border border-white/5">
                    <img 
                      src={recipe.img} 
                      alt={recipe.name} 
                      className="w-full h-full object-cover grayscale-[0.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                    />
                    
                    {/* Floating Badge */}
                    <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full">
                      <span className="text-[8px] font-black text-white/90 tracking-widest uppercase">
                        {recipe.category}
                      </span>
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent opacity-90" />
                  </div>

                  {/* Info Section */}
                  <div className="px-1.5">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-[1px] w-4 bg-orange-500/80" />
                      <span className="text-orange-500 text-[8px] font-black uppercase tracking-widest">
                        {recipe.level}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-black uppercase italic tracking-tight text-white/90 group-hover:text-orange-500 transition-colors mb-3 line-clamp-1">
                      {recipe.name}
                    </h3>
                  </div>
                </div>

                {/* Footer Meta */}
                <div className="px-1.5 mt-auto flex items-center justify-between border-t border-white/5 pt-3 mb-0.5">
                  <span className="flex items-center gap-1 text-white/40 text-[9px] font-black uppercase tracking-wider">
                    <Icons.Clock size={11} className="text-white/30" /> {recipe.time}
                  </span>
                  
                  {/* Action Button */}
                  <div className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-orange-400 bg-orange-500/5 group-hover:bg-orange-500 group-hover:text-black px-2.5 py-1.5 rounded-full border border-orange-500/10 group-hover:border-transparent transition-all duration-300">
                    <span>View Blueprint</span>
                    <Icons.ArrowUpRight size={10} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredRecipes.length === 0 && (
          <div className="py-24 text-center">
            <Icons.SearchX size={36} className="mx-auto text-white/10 mb-3" />
            <p className="text-white/20 text-xs font-bold uppercase tracking-widest">No recipes found.</p>
          </div>
        )}
      </div>

      {/* --- NEW SIDE-BY-SIDE SPLIT-SCREEN DRAWER --- */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Main Side Panel Container (Widened for side-by-side design) */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 240 }}
              className="relative h-full w-full lg:w-[850px] md:w-[700px] sm:w-[550px] bg-[#090909] border-l border-white/10 flex flex-col md:flex-row shadow-2xl overflow-hidden"
            >
              
              {/* LEFT SIDE: Fixed Image Frame (Visible nicely on desktop) */}
              <div className="relative w-full md:w-[42%] h-[280px] md:h-full shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-black">
                <img 
                  src={selectedRecipe.img} 
                  alt={selectedRecipe.name} 
                  className="w-full h-full object-cover grayscale-[0.05]" 
                />
                {/* Image Gradient Darkening Layer */}
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-[#090909]/90" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                
                {/* Floating Close Button on top of Image for Mobile */}
                <button 
                  onClick={() => setSelectedRecipe(null)}
                  className="absolute top-4 left-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white md:hidden hover:bg-black/80 transition-colors"
                >
                  <Icons.X size={16} />
                </button>
              </div>

              {/* RIGHT SIDE: Complete Recipe Documentation & Details */}
              <div className="flex-1 h-full flex flex-col justify-between overflow-hidden bg-[#090909]">
                
                {/* Header Actions Panel */}
                <div className="px-6 pt-5 pb-3 flex justify-between items-center border-b border-white/5 shrink-0">
                  <span className="text-[9px] font-black tracking-[0.25em] text-orange-500 uppercase">
                    Culinary Blueprint Document
                  </span>
                  <button 
                    onClick={() => setSelectedRecipe(null)}
                    className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white hidden md:block"
                  >
                    <Icons.X size={14} />
                  </button>
                </div>

                {/* Scrollable Core Content Panel */}
                <div className="p-6 overflow-y-auto flex-1 space-y-6 [scrollbar-width:thin]">
                  <div>
                    {/* Category & Stats Metadata */}
                    <div className="flex gap-1.5 items-center mb-2.5">
                      <span className="text-[8px] font-black tracking-wider uppercase bg-orange-500/10 text-orange-400 px-2.5 py-0.5 rounded border border-orange-500/20">
                        {selectedRecipe.category}
                      </span>
                      <span className="text-[8px] font-black tracking-wider uppercase bg-white/5 text-white/50 px-2.5 py-0.5 rounded border border-white/5 flex items-center gap-1">
                        <Icons.Clock size={9} /> {selectedRecipe.time}
                      </span>
                      <span className="text-[8px] font-black tracking-wider uppercase bg-white/5 text-white/50 px-2.5 py-0.5 rounded border border-white/5 flex items-center gap-1">
                        <Icons.TrendingUp size={9} /> {selectedRecipe.level}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter text-white mb-2 leading-tight">
                      {selectedRecipe.name}
                    </h2>

                    <p className="text-xs text-white/50 leading-relaxed italic">
                      "{selectedRecipe.desc}"
                    </p>
                  </div>

                  {/* 1. Ingredients Column */}
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white border-b border-white/5 pb-2 mb-3 flex items-center gap-1.5">
                      <Icons.ListFilter size={12} className="text-orange-500" /> Ingredients Required
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedRecipe.ingredients?.map((ing, i) => (
                        <div key={i} className="text-xs text-white/70 flex items-center gap-2 bg-white/[0.01] p-2 rounded-xl border border-white/[0.02]">
                          <span className="h-1 w-1 rounded-full bg-orange-500 shrink-0" />
                          <span>{ing}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 2. Step-by-Step Cooking Guide Column */}
                  <div className="pb-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white border-b border-white/5 pb-2 mb-3 flex items-center gap-1.5">
                      <Icons.Activity size={12} className="text-orange-500" /> Method of Preparation
                    </h4>
                    <ol className="space-y-2.5">
                      {selectedRecipe.steps?.map((step, i) => (
                        <li key={i} className="text-xs text-white/70 flex gap-3 items-start bg-white/[0.01] p-3 rounded-xl border border-white/[0.02]">
                          <span className="font-black text-orange-500 text-[10px] bg-orange-500/10 px-1.5 py-0.5 rounded shrink-0">
                            0{i + 1}
                          </span>
                          <p className="leading-relaxed text-white/80">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Fixed Bottom Action Panel */}
                <div className="border-t border-white/5 p-4 bg-[#090909] shrink-0">
                  <button 
                    onClick={() => setSelectedRecipe(null)}
                    className="w-full py-3 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] transition-all rounded-xl text-black font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-orange-500/10"
                  >
                    <Icons.CheckCircle size={14} /> Close Blueprint
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Recipes;