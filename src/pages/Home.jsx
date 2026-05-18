import React, { useState } from 'react';
import { Search, Clock, Flame, Star, ChevronRight, UtensilsCrossed, Users, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Curated 16 Elite Recipes Data with Full Details for Popup
const recipes = [
  { 
    id: 1, title: "Classic Beef Burger", cal: "550", time: "15 mins", rating: "4.9", reviews: "128", 
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", cat: "Burgers", level: "Easy", servings: "2", tag: "Trending",
    desc: "A premium juicy wagyu beef patty seasoned to perfection, layered with sharp cheddar cheese, artisan lettuce, and our signature secret house sauce.",
    ingredients: ["100% Wagyu Beef Patty", "Brioche Bun", "Sharp Cheddar", "Secret House Sauce", "Fresh Lettuce & Tomato"]
  },
  { 
    id: 2, title: "Cheesy Pizza Margherita", cal: "720", time: "25 mins", rating: "4.8", reviews: "94", 
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600", cat: "Pizza", level: "Medium", servings: "4", tag: "Popular",
    desc: "Authentic Neapolitan crust topped with san marzano tomato sauce, fresh buffalo mozzarella pearls, organic basil leaves, and a drizzle of extra virgin olive oil.",
    ingredients: ["Neapolitan Dough", "San Marzano Tomatoes", "Buffalo Mozzarella", "Fresh Basil", "Extra Virgin Olive Oil"]
  },
  { 
    id: 3, title: "Creamy White Alfredo Pasta", cal: "480", time: "20 mins", rating: "4.9", reviews: "215", 
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600", cat: "Pasta", level: "Easy", servings: "1", tag: "Chef Choice",
    desc: "Rich fettuccine tossed in an ultra-creamy parmigiano-reggiano and butter reduction sauce, finished with cracked black pepper and freshly shaved truffles.",
    ingredients: ["Fettuccine Pasta", "Heavy Cream", "Parmigiano-Reggiano", "Gourmet Butter", "Shaved Black Truffle"]
  },
  { 
    id: 4, title: "Rustic Garlic Chicken", cal: "610", time: "35 mins", rating: "4.7", reviews: "88", 
    img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600", cat: "Chicken", level: "Hard", servings: "3", tag: "Top Rated",
    desc: "Slow-roasted organic chicken thighs marinated in wild garlic, rosemary infused butter, and lemon zest, cooked until the skin is perfectly golden crisp.",
    ingredients: ["Organic Chicken Thighs", "Wild Garlic", "Fresh Rosemary", "Artisan Butter", "Lemon Zest"]
  },
  { 
    id: 5, title: "Royal Saffron Gulab Jamun", cal: "380", time: "30 mins", rating: "5.0", reviews: "340", 
    img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600", cat: "Sweets", level: "Medium", servings: "5", tag: "Best Seller",
    desc: "Traditional milk dumplings gently fried in pure desi ghee, steeped overnight in a rich cardamon and premium Kashmiri saffron infused sugar syrup.",
    ingredients: ["Pure Khoya (Milk Solids)", "Desi Ghee", "Kashmiri Saffron", "Cardamom Pods", "Silver Edible Leaf"]
  },
  { 
    id: 6, title: "Molten Chocolate Lava Cake", cal: "450", time: "18 mins", rating: "4.9", reviews: "198", 
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600", cat: "Cakes", level: "Medium", servings: "2", tag: "Luxury",
    desc: "Decadent Belgian dark chocolate cake with a rich, velvety liquid chocolate core that flows gracefully upon the first spoon stroke.",
    ingredients: ["Belgian Dark Chocolate", "Gourmet Cocoa Powder", "Organic Eggs", "Vanilla Extract", "Powdered Sugar"]
  },
  { 
    id: 7, title: "Smoked Salmon Avocado Toast", cal: "320", time: "12 mins", rating: "4.8", reviews: "112", 
    img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600", cat: "Burgers", level: "Easy", servings: "2", tag: "Healthy Choice",
    desc: "Artisanal sourdough bread toasted, spread with whipped avocado cream, and topped with delicate ribbons of premium cold-smoked Atlantic salmon.",
    ingredients: ["Sourdough Bread", "Atlantic Smoked Salmon", "Hass Avocado", "Microgreens", "Capers & Dill"]
  },
  { 
    id: 8, title: "BBQ Chicken Feast Pizza", cal: "850", time: "28 mins", rating: "4.9", reviews: "156", 
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600", cat: "Pizza", level: "Medium", servings: "4", tag: "Trending",
    desc: "Smoky hickory wood BBQ sauce base layered with grilled chicken chunks, sharp red onions, and a triple cheese blend of mozzarella, cheddar, and gouda.",
    ingredients: ["Pizza Crust", "Hickory BBQ Sauce", "Grilled Chicken Breast", "Red Onions", "Triple Cheese Blend"]
  },
  { 
    id: 9, title: "Truffle Mushroom Risotto", cal: "520", time: "40 mins", rating: "4.7", reviews: "73", 
    img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600", cat: "Pasta", level: "Hard", servings: "2", tag: "Signature",
    desc: "Creamy Italian arborio rice slow-cooked in a rich vegetable broth reduction, packed with wild porcini mushrooms and finished with truffle oil.",
    ingredients: ["Arborio Rice", "Porcini Mushrooms", "Vegetable Broth", "White Wine Reduction", "White Truffle Oil"]
  },
  { 
    id: 10, title: "Crispy Peri Peri Wings", cal: "420", time: "22 mins", rating: "4.6", reviews: "204", 
    img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600", cat: "Chicken", level: "Easy", servings: "3", tag: "Spicy",
    desc: "Flame-grilled jumbo chicken wings tossed in an authentic African bird's eye chili (Peri-Peri) glaze, providing a perfect balance of heat and tang.",
    ingredients: ["Jumbo Chicken Wings", "Bird's Eye Chili", "Garlic & Lemon Glaze", "Smoked Paprika", "Herbs"]
  },
  { 
    id: 11, title: "Premium Pistachio Baklava", cal: "410", time: "45 mins", rating: "5.0", reviews: "189", 
    img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600", cat: "Sweets", level: "Hard", servings: "6", tag: "Exotic",
    desc: "Crispy layers of micro-thin phyllo pastry generously packed with finely crushed Turkish pistachios, sweetened with pure organic honey glaze.",
    ingredients: ["Phyllo Pastry Sheets", "Turkish Pistachios", "Organic Honey", "Clarified Butter", "Rosewater Essence"]
  },
  { 
    id: 12, title: "Red Velvet Luxury Pastry", cal: "490", time: "20 mins", rating: "4.8", reviews: "142", 
    img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600", cat: "Cakes", level: "Medium", servings: "2", tag: "New Arrival",
    desc: "Light and velvety layers of vibrant red velvet sponge cake layered beautifully with a tangy, premium Madagascar vanilla cream cheese frosting.",
    ingredients: ["Red Velvet Sponge", "Madagascar Vanilla", "Premium Cream Cheese", "Buttermilk", "White Chocolate Curls"]
  },
  { 
    id: 13, title: "Double Stack Wagyu Smash", cal: "890", time: "20 mins", rating: "4.9", reviews: "410", 
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600", cat: "Burgers", level: "Medium", servings: "1", tag: "Premium Elite",
    desc: "Two ultra-thin smashed wagyu beef patties with caramelized crispy edges, double american cheese, and pickled gherkins on a buttered potato bun.",
    ingredients: ["Double Wagyu Patty", "Potato Bun", "American Cheese Slice", "Pickled Gherkins", "Smash Sauce"]
  },
  { 
    id: 14, title: "Spiced Tandoori Chicken Platter", cal: "580", time: "30 mins", rating: "4.9", reviews: "285", 
    img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=600", cat: "Chicken", level: "Medium", servings: "4", tag: "Desi Luxury",
    desc: "Tender chicken chunks marinated in thick hung yogurt and special hand-ground tandoori spices, char-grilled over natural charcoal embers.",
    ingredients: ["Boneless Chicken Chunks", "Hung Yogurt", "Kashmiri Red Chili", "Garam Masala", "Mint Chutney Marinade"]
  },
  { 
    id: 15, title: "Golden Leaf Macarons Box", cal: "290", time: "50 mins", rating: "5.0", reviews: "520", 
    img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600", cat: "Sweets", level: "Hard", servings: "8", tag: "Royal Gold",
    desc: "Dainty Parisian almond meringue shells with a smooth crisp surface and chewy center, filled with rich white chocolate ganache and real gold leaf sheets.",
    ingredients: ["Almond Flour", "Egg Whites", "White Chocolate Ganache", "French Edible Gold Leaf", "Natural Extracts"]
  },
  { 
    id: 16, title: "Dark Chocolate Fudge Tier Cake", cal: "680", time: "45 mins", rating: "4.8", reviews: "167", 
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", cat: "Cakes", level: "Hard", servings: "6", tag: "Overload",
    desc: "Rich, dense, and incredibly moist triple-layered chocolate fudge cake coated with an intense dark chocolate glaze and premium cacao nibs.",
    ingredients: ["Dutch Processed Cacao", "Fudge Frosting", "Espresso Powder (Enhancer)", "Brown Sugar", "Dark Chocolate Shavings"]
  }
];

const categories = ["All", "Burgers", "Pizza", "Pasta", "Chicken", "Sweets", "Cakes"];

const Home = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // NEW STATE: Selected recipe dynamic data track karne ke liye
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Filter functionality
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = activeCategory === "All" || recipe.cat === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative min-h-screen bg-[#030712] text-white overflow-hidden pb-32">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-orange-600/[0.08] to-transparent blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[35%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-amber-500/[0.04] to-transparent blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- HERO SECTION --- */}
        <div className="text-center pt-28 pb-16 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 bg-white/[0.02] border border-white/[0.05] px-4 py-1.5 rounded-full mb-6 backdrop-blur-md"
          >
            <Sparkles size={13} className="text-orange-500 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400">NexFlow Luxury Culinary</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase leading-none max-w-4xl text-center">
            Find Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-amber-200 font-black tracking-tight">
              Masterpiece.
            </span>
          </h1>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg font-medium tracking-wide leading-relaxed">
            A premium collection of high-end recipes, detailed nutritional metrics, and expert techniques designed exclusively for passionate home chefs.
          </p>
        </div>

        {/* --- SEARCH FIELD --- */}
        <div className="relative max-w-xl mx-auto mb-16 px-2">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-20">
            <Search size={16} />
          </div>
          <input 
            type="text" 
            value={query}
            placeholder="Search global luxury recipes..." 
            className="w-full bg-white/[0.02] border border-white/[0.06] focus:border-orange-500/40 focus:bg-white/[0.03] py-3.5 pl-12 pr-4 rounded-2xl focus:outline-none transition-all duration-500 text-sm tracking-wider text-white placeholder-slate-600 font-medium shadow-xl relative z-10"
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* --- CATEGORY TABS --- */}
        <div className="flex items-center justify-center gap-2 mb-20 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                activeCategory === cat 
                  ? "bg-white text-black border-white shadow-[0_10px_20px_rgba(255,255,255,0.05)] scale-105"
                  : "bg-white/[0.01] text-slate-500 border-white/[0.03] hover:text-white hover:border-white/[0.1] hover:bg-white/[0.02]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- RECIPES GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe) => (
              <motion.div
                key={recipe.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-gradient-to-b from-white/[0.02] to-transparent rounded-3xl overflow-hidden border border-white/[0.03] hover:border-orange-500/20 transition-all duration-500 flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.4)] group hover:shadow-[0_10px_30px_rgba(234,88,12,0.05)] hover:-translate-y-1.5"
              >
                {/* Image Frame */}
                <div className="h-48 overflow-hidden relative m-2.5 rounded-2xl bg-black">
                  <img src={recipe.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-90 group-hover:brightness-100" alt={recipe.title} />
                  
                  <div className="absolute top-3 left-3 flex gap-1.5 items-center">
                    <span className="bg-orange-600 text-white text-[8px] uppercase font-black tracking-widest px-2.5 py-1 rounded-md shadow-lg">
                      {recipe.tag}
                    </span>
                    <span className="bg-black/60 backdrop-blur-md text-slate-400 text-[8px] uppercase font-bold tracking-wider px-2 py-1 rounded-md border border-white/[0.05]">
                      {recipe.level}
                    </span>
                  </div>
                </div>

                {/* Info Container */}
                <div className="px-5 pb-5 pt-2 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-200 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 mb-1 tracking-tight leading-snug h-12">
                      {recipe.title}
                    </h3>

                    <div className="flex items-center gap-1.5 mb-4 text-[10px] text-slate-500 font-semibold">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        <Star size={11} className="fill-amber-500" />
                        <span className="font-bold text-slate-300">{recipe.rating}</span>
                      </div>
                      <span>•</span>
                      <span className="tracking-wide">({recipe.reviews} reviews)</span>
                    </div>
                    
                    {/* Specs Sheet */}
                    <div className="grid grid-cols-3 gap-1 bg-white/[0.01] p-2.5 rounded-xl border border-white/[0.02] text-center mb-5 text-[10px] text-slate-400">
                      <div className="flex flex-col items-center gap-1 border-r border-white/[0.03]">
                        <Clock size={11} className="text-orange-500/80" />
                        <span className="font-bold text-slate-300">{recipe.time}</span>
                      </div>
                      <div className="flex flex-col items-center gap-1 border-r border-white/[0.03]">
                        <Flame size={11} className="text-amber-500/80" />
                        <span className="font-bold text-slate-300">{recipe.cal} Kcal</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <Users size={11} className="text-orange-500/80" />
                        <span className="font-bold text-slate-300">{recipe.servings} Serves</span>
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTON: Opens the modal locally instantly */}
                  <button 
                    onClick={() => setSelectedRecipe(recipe)}
                    className="w-full bg-white/[0.02] hover:bg-orange-600 border border-white/[0.04] hover:border-orange-600 text-slate-300 hover:text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all duration-300 transform active:scale-95 cursor-pointer shadow-md text-center"
                  >
                    View Masterpiece <ChevronRight size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredRecipes.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <UtensilsCrossed size={36} className="mx-auto text-slate-800 mb-4" />
            <p className="text-slate-500 text-xs font-semibold tracking-wide">No culinary masterpieces match your sophisticated criteria.</p>
          </motion.div>
        )}
      </div>

      {/* --- PREMIUM DYNAMIC DETAIL MODAL (POPUP SYSTEM) --- */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            {/* Backdrop Dismiss Trigger */}
            <div className="absolute inset-0" onClick={() => setSelectedRecipe(null)}></div>

            {/* Modal Body Container */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl bg-[#0b0f19] border border-white/[0.08] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-10 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              {/* Close Icon Button */}
              <button 
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 right-4 bg-black/50 text-slate-400 hover:text-white p-2 rounded-full border border-white/[0.05] hover:border-white/20 transition-all z-30 cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Banner Image */}
              <div className="h-64 w-full relative">
                <img src={selectedRecipe.img} className="w-full h-full object-cover brightness-75" alt={selectedRecipe.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className="bg-orange-600 text-white text-[9px] uppercase font-black tracking-widest px-3 py-1 rounded-md shadow-md mb-2 inline-block">
                    {selectedRecipe.tag}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase">{selectedRecipe.title}</h2>
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-6 md:p-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 bg-white/[0.02] p-3 rounded-2xl border border-white/[0.03] text-center mb-6 text-xs text-slate-300">
                  <div className="flex flex-col items-center justify-center gap-1 border-r border-white/[0.05]">
                    <Clock size={14} className="text-orange-500" />
                    <span className="font-bold">{selectedRecipe.time}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 border-r border-white/[0.05]">
                    <Flame size={14} className="text-amber-500" />
                    <span className="font-bold">{selectedRecipe.cal} Kcal</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1">
                    <Users size={14} className="text-orange-500" />
                    <span className="font-bold">{selectedRecipe.servings} Servings</span>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h4 className="text-[11px] font-black tracking-widest uppercase text-slate-500 mb-2">The Creation</h4>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-medium">{selectedRecipe.desc}</p>
                </div>

                {/* Ingredients List */}
                <div>
                  <h4 className="text-[11px] font-black tracking-widest uppercase text-slate-500 mb-2">Ingredients Architecture</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedRecipe.ingredients?.map((ing, index) => (
                      <div key={index} className="flex items-center gap-2 bg-white/[0.01] border border-white/[0.03] px-3 py-2 rounded-xl text-xs text-slate-400">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                        {ing}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;