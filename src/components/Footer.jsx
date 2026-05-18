import React, { useState } from 'react';
import * as Icons from 'lucide-react'; 
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  // States for Email Process
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  // Dummy Email Logic
  const handleSubscribe = (e) => {
    e.preventDefault();
    
    // 1. Validation check
    if (!email || !email.includes('@')) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    // 2. Start Loading State
    setStatus('loading');

    // 3. Simulate Fake Delay (1.5 seconds)
    setTimeout(() => {
      console.log("Dummy Submission Received:", email);
      setStatus('success');
      setEmail(''); // Clear input after success
      
      // 4. Reset to idle after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const getIcon = (name) => {
    const IconComponent = Icons[name] || Icons.HelpCircle;
    return <IconComponent size={20} />;
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-24 pb-12 overflow-hidden font-sans text-left">
      {/* Background Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Identity */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-600/20">
                <span className="text-black font-black text-2xl italic">N</span>
              </div>
              <h2 className="text-2xl font-black tracking-tighter italic uppercase text-white">
                NEXFLOW <span className="text-orange-500">KITCHEN</span>
              </h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs italic">
              "Revolutionizing the way you cook. High-end recipes for high-end chefs."
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {['Facebook', 'Instagram', 'Twitter', 'Youtube'].map((name) => (
                <motion.a 
                  key={name}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#" 
                  className="w-11 h-11 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-orange-500 hover:border-orange-500/50 transition-all duration-300"
                >
                  {getIcon(name)}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Categories Section */}
          <div>
            <h3 className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-10 opacity-40">Categories</h3>
            <ul className="flex flex-col gap-5 text-slate-400 text-sm font-bold uppercase tracking-tight">
              {['Artisan Pizza', 'Luxury Pasta', 'Royal Sweets'].map((item) => (
                <li key={item} className="hover:text-orange-500 transition-all cursor-pointer flex items-center gap-3 group">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-600 scale-0 group-hover:scale-100 transition-all duration-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Location Section */}
          <div>
            <h3 className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-10 opacity-40">Location</h3>
            <div className="flex flex-col gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-orange-500/10 transition-colors">
                    <Icons.MapPin size={18} className="text-orange-500" />
                </div>
                <span className="group-hover:text-white transition-colors">Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-orange-500/10 transition-colors">
                    <Icons.Mail size={18} className="text-orange-500" />
                </div>
                <span className="group-hover:text-white transition-colors lowercase italic">chef@nexflow.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter Section (Interactive) */}
          <div className="flex flex-col">
            <h3 className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-10 opacity-40">Join the Club</h3>
            <form onSubmit={handleSubscribe} className="relative group">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your luxury email" 
                className={`w-full bg-white/[0.03] border ${status === 'error' ? 'border-red-500/50' : 'border-white/10'} rounded-2xl py-4 px-5 text-xs text-white focus:outline-none focus:border-orange-500/50 transition-all pr-14`}
              />
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-2 top-2 bottom-2 bg-orange-500 text-black px-4 rounded-xl hover:bg-white transition-all flex items-center justify-center min-w-[45px]"
              >
                {status === 'loading' ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <Icons.Loader2 size={18} />
                  </motion.div>
                ) : (
                  <Icons.ArrowRight size={18} />
                )}
              </button>
              
              {/* Animated Feedback Messages */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-8 left-0 text-[10px] font-black text-green-500 uppercase tracking-widest"
                  >
                    Welcome to the Inner Circle!
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-8 left-0 text-[10px] font-black text-red-500 uppercase tracking-widest"
                  >
                    Please enter a valid email
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/30">
            &copy; {currentYear} NEXFLOW GROUP — Premium Kitchen Tech
          </p>
          <div className="flex gap-8">
            <span className="text-[9px] font-black text-white/20 uppercase tracking-widest hover:text-orange-500 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-[9px] font-black text-white/20 uppercase tracking-widest hover:text-orange-500 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;