import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Imports (In paths ko zaroor check kar lein ke aapki files yahin hain!)
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import Masters from './pages/Masters';
import GuestChef from './pages/GuestChef';
// 1. HAMNE AAPKA RECIPE DETAILS PAGE YAHAN IMPORT KIYA
import RecipeDetails from './pages/RecipeDetails'; 

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        
        {/* 2. MAIN FIX: Yeh route missing tha, isko ab add kar diya hai */}
        <Route path="/recipe/:id" element={<RecipeDetails />} />
        
        <Route path="/masters" element={<Masters />} />
        <Route path="/about" element={<Masters />} /> 
        <Route path="/guest-chef" element={<GuestChef />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Router>
      <div className="bg-[#050505] min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;