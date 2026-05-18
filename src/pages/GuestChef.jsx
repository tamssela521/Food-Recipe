import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Award, Calendar, Clock, Star, Sparkles, 
  MapPin, X, Check, Users, ShieldCheck, Flame, BookOpen, 
  Compass, Zap, Layers, HelpCircle, ChevronDown, Monitor, Package
} from 'lucide-react';

const GUEST_DATA = {
  name: "MINAHIL QUEEN",
  role: "International Guest Chef",
  origin: "Paris, France",
  specialty: "High-End Patisserie & Desserts",
  bio: "Minahil Queen aik world-renowned pastry chef hain jo NexFlow Kitchen mein apni signature French techniques share karne aayi hain. Unka kaam aesthetics aur taste ka ek perfect blend hai jo global benchmarks ko touch karta hai.",
  img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  achievements: ["Michelin Star Consultant", "Top Pastry Artist 2024", "Author of 'Sweet Art'"]
};

const PARISIAN_DESSERTS = [
  { id: 1, name: "Gilded Raspberry Éclair", category: "Haute Pâtisserie", rating: "5.0", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
  { id: 2, name: "Velvet Saffron Entremet", category: "Avant-Garde", rating: "4.9", img: "https://images.unsplash.com/photo-1533814960454-6e3894d30254?w=500" },
  { id: 3, name: "Deconstructed Mille-Feuille", category: "Classic French", rating: "5.0", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" }
];

const SYLLABUS_STEPS = [
  { step: "01", title: "The Chemistry of Pastry", desc: "Understanding critical sugar stabilization, crystal structures, and molecular flour mechanics under variable thermal states." },
  { step: "02", title: "Sculpting & Airbrushing", desc: "Mastering real gold leaf manipulation, velvet cocoa sprays, and high-gloss gelatin mirror glaze execution." },
  { step: "03", title: "Plating Architecture", desc: "Designing visual weight balance, geometric spacing, and fluid aesthetic flow on modern commercial canvas." }
];

const METRIC_METERS = [
  { title: "Visual Precision", percentage: "98%", level: "Absolute Perfection" },
  { title: "Sugar Control Optimization", percentage: "92%", level: "Scientific Balance" },
  { title: "Texture Layering Design", percentage: "96%", level: "Multi-Sensory Architecture" }
];

const LAB_EQUIPMENTS = [
  { name: "Thermal Induction Sizers", code: "NFX-400", function: "Precision sugar manipulation and structural boiling." },
  { name: "Cryo-Freezing Chambers", code: "CRYO-LITE", function: "Instant molecular setting for complex entremets." },
  { name: "Acoustic Emulsifiers", code: "EMU-SILK", function: "Flawless velvet coatings without micro-air pockets." }
];

const FAQ_ITEMS = [
  { q: "Do I need professional experience to attend?", a: "While basic kitchen familiarity is beneficial, this masterclass spans foundational micro-steps to highly advanced structural scaling, making it optimal for both rising and veteran artisans." },
  { q: "Will ingredients be provided or should I source them?", a: "NexFlow completely sources all premium ingredients including organic Madagascar vanilla pods, French cream extracts, and edible gold elements." },
  { q: "Is the certificate globally recognized?", a: "Yes, you will receive an exclusive physical credential verified and co-signed by Chef Minahil Queen and the NexFlow Guild Directors." }
];

const GuestChef = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [bookingForm, setBookingForm] = useState({ fullName: '', email: '', preferredTime: 'Morning Batch' });

  const handleInputChange = (e) => {
    setBookingForm({ ...bookingForm, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      setIsBookingOpen(false);
      setBookingForm({ fullName: '', email: '', preferredTime: 'Morning Batch' });
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-32 pb-32 bg-[#030712] text-white overflow-hidden relative">
      
      {/* High-Fidelity Ambient Light Sources */}
      <div className="absolute top-[-10%] left-[-10%] w-[900px] h-[900px] rounded-full bg-gradient-to-br from-orange-600/[0.05] to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[40%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-tl from-amber-500/[0.04] to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[20%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-orange-500/[0.02] to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* ================= SECTION 1: DYNAMIC PROFILE HERO ================= */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-36">
          
          {/* Left Block: Image Presentation Canvas */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full lg:w-1/2"
          >
            <div className="absolute inset-0 bg-orange-500/10 blur-3xl rounded-full opacity-60 pointer-events-none" />
            
            <div className="relative z-10 border border-white/[0.06] rounded-[3.5rem] overflow-hidden group shadow-2xl bg-[#0b0f19]">
              <img 
                src={GUEST_DATA.img} 
                alt={GUEST_DATA.name}
                className="w-full h-[580px] object-cover grayscale-[12%] group-hover:grayscale-0 transition-all duration-1000 ease-out group-hover:scale-102"
              />
              {/* Luxury Origin Badge */}
              <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex items-center gap-3">
                <div className="p-2 bg-orange-600/20 text-orange-500 rounded-xl">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-slate-400 text-[8px] font-black uppercase tracking-widest">Global Residence</p>
                  <p className="text-white text-xs font-bold tracking-wide">{GUEST_DATA.origin}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Block: Content Architecture */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={12} className="text-orange-500 animate-spin" style={{ animationDuration: '5s' }} />
              <span className="bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-orange-500/20">
                {GUEST_DATA.role}
              </span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-6">
              {GUEST_DATA.name.split(' ')[0]} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                {GUEST_DATA.name.split(' ')[1]}
              </span>
            </h1>

            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xl font-medium tracking-wide">
              {GUEST_DATA.bio}
            </p>

            {/* Achievements Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {GUEST_DATA.achievements.map((item, i) => (
                <div key={i} className="bg-white/[0.01] border border-white/[0.03] p-4 rounded-xl flex items-start gap-2.5">
                  <Award size={14} className="text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider leading-snug">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Trigger */}
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsBookingOpen(true)}
              className="px-8 py-4 bg-white text-black hover:bg-orange-600 hover:text-white font-black text-[10px] uppercase tracking-widest rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg cursor-pointer"
            >
              Secure Masterclass Seat 
              <ArrowRight size={14} />
            </motion.button>
          </motion.div>

        </div>


        {/* ================= SECTION 2: LIVE STATS SYSTEMS ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-36 bg-gradient-to-b from-white/[0.01] to-transparent border border-white/[0.03] p-6 rounded-3xl backdrop-blur-md">
          <div className="text-center p-4 border-r border-white/[0.03]">
            <Users className="text-orange-500 mx-auto mb-2" size={18} />
            <p className="text-2xl font-black">25 Only</p>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Available Slates</p>
          </div>
          <div className="text-center p-4 md:border-r border-white/[0.03]">
            <Clock className="text-amber-500 mx-auto mb-2" size={18} />
            <p className="text-2xl font-black">3 Days</p>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Intensive Blueprint</p>
          </div>
          <div className="text-center p-4 border-r border-white/[0.03]">
            <BookOpen className="text-orange-500 mx-auto mb-2" size={18} />
            <p className="text-2xl font-black">100%</p>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Hands-on Lab</p>
          </div>
          <div className="text-center p-4">
            <ShieldCheck className="text-amber-500 mx-auto mb-2" size={18} />
            <p className="text-2xl font-black">Parisian</p>
            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1">Certified Guild</p>
          </div>
        </div>


        {/* ================= SECTION 3: THE SENSORY FLAVOR MATRIX ================= */}
        <div className="mb-36 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-500">Execution Standards</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1 mb-4 tracking-tight">The Aesthetic Calibrations</h2>
            <p className="text-slate-500 text-xs leading-relaxed max-w-sm">Every recipe crafted by Chef Minahil is calculated down to absolute geometric variables and texture consistency models.</p>
          </div>
          <div className="space-y-5 bg-white/[0.01] border border-white/[0.03] p-8 rounded-[2rem]">
            {METRIC_METERS.map((meter, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-slate-300">{meter.title}</span>
                  <span className="font-black text-orange-500 font-mono">{meter.percentage}</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: meter.percentage }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
                  />
                </div>
                <span className="text-[8px] text-slate-600 font-bold uppercase tracking-wider block mt-1">{meter.level}</span>
              </div>
            ))}
          </div>
        </div>


        {/* ================= SECTION 4: SYLLABUS WORKFLOW ================= */}
        <div className="mb-36">
          <div className="text-center mb-16">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-500">Curriculum Roadmap</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1 tracking-tight">The Masterclass Blueprint</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SYLLABUS_STEPS.map((step) => (
              <div key={step.step} className="bg-white/[0.01] border border-white/[0.03] p-8 rounded-3xl relative overflow-hidden group hover:bg-white/[0.02] transition-colors duration-300">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-black font-mono text-slate-700">{step.step}</span>
                  <div className="p-2 bg-white/[0.02] rounded-xl border border-white/5 text-orange-500">
                    <Compass size={14} />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-200 mb-2 tracking-tight">{step.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>


        {/* ================= SECTION 5: ADVANCED INDUSTRIAL LAB EQUIPMENT ================= */}
        <div className="mb-36">
          <div className="text-center mb-16">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">Lab Infrastructure</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1 tracking-tight">High-End Instrumentation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LAB_EQUIPMENTS.map((eq, idx) => (
              <div key={idx} className="bg-[#0b0f19]/30 border border-white/5 p-6 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-orange-600/10 text-orange-500 rounded-xl mt-0.5">
                  <Layers size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">{eq.name}</h4>
                    <span className="text-[8px] bg-white/5 text-slate-500 px-1.5 py-0.5 rounded font-mono font-bold">{eq.code}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{eq.function}</p>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* ================= SECTION 6: EXHIBITION GALLERY ================= */}
        <div className="mb-36">
          <div className="text-center md:text-left mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">Exhibition Grid</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1 tracking-tight">Parisian Masterpieces</h2>
            </div>
            <p className="text-slate-500 text-xs max-w-xs md:text-right font-medium leading-relaxed">
              Live demonstrations of structural sugar sculpting developed for elite French hotel lines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARISIAN_DESSERTS.map((dessert) => (
              <div key={dessert.id} className="group bg-gradient-to-b from-white/[0.01] to-transparent border border-white/[0.03] rounded-3xl overflow-hidden shadow-lg hover:border-orange-500/10 transition-all duration-500">
                <div className="h-56 overflow-hidden relative">
                  <img src={dessert.img} alt={dessert.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-95" />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/5 flex items-center gap-1 text-[10px] font-bold text-amber-400">
                    <Star size={10} className="fill-amber-400 text-amber-400" /> {dessert.rating}
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-[8px] uppercase tracking-widest font-black text-orange-500">{dessert.category}</span>
                  <h3 className="text-sm font-bold text-slate-200 mt-1 tracking-tight group-hover:text-white">{dessert.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* ================= SECTION 7: FAQ INFRASTRUCTURE ================= */}
        <div className="mb-36 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle size={22} className="text-orange-500 mx-auto mb-2" />
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">Masterclass Clearances</h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <div key={index} className="bg-white/[0.01] border border-white/[0.03] rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.01]"
                >
                  <span className="text-xs md:text-sm font-bold text-slate-200">{item.q}</span>
                  <ChevronDown size={14} className={`text-slate-500 transition-transform duration-300 ${openFaq === index ? "rotate-180 text-orange-500" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-white/[0.01]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>


        {/* ================= SECTION 8: BOTTOM EXTRA VALUE BANNER ================= */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-orange-600/[0.08] via-amber-600/[0.02] to-transparent border border-white/[0.04] p-12 rounded-[2.5rem] text-center overflow-hidden"
        >
          <Flame size={24} className="text-orange-500 mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight max-w-md mx-auto">Ready to Ascend Your Skills?</h2>
          <p className="text-slate-500 text-xs max-w-sm mx-auto mt-2 mb-6">Spaces are limited to ensure micro-group interaction quality inside our production grid.</p>
          <button 
            onClick={() => setIsBookingOpen(true)}
            className="bg-white hover:bg-orange-600 text-black hover:text-white px-8 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer active:scale-95"
          >
            Claim Class Allocation Slot
          </button>
        </motion.div>

      </div>


      {/* ================= MODAL MASTERCLASS RESERVATION INTERACTIVE SYSTEM ================= */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-[#0b0f19] border border-white/10 rounded-[2rem] p-8 shadow-2xl overflow-hidden"
            >
              {/* Close Icon Trigger */}
              <button 
                onClick={() => setIsBookingOpen(false)} 
                className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>

              {!isBooked ? (
                <>
                  <div className="mb-6">
                    <div className="flex items-center gap-1.5 text-orange-500 mb-1">
                      <Flame size={12} className="animate-pulse" />
                      <span className="text-[8px] font-black uppercase tracking-widest">Exclusive Entry Loop</span>
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-tight">Reserve Seat Tier</h3>
                    <p className="text-slate-500 text-xs mt-1">Learn structural sugar engineering from Chef Minahil Queen.</p>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[8px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Artisan Name</label>
                      <input type="text" name="fullName" required value={bookingForm.fullName} onChange={handleInputChange} placeholder="e.g., Zain Ahmed" className="w-full bg-white/[0.02] border border-white/5 focus:border-orange-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Secure Email Route</label>
                      <input type="email" name="email" required value={bookingForm.email} onChange={handleInputChange} placeholder="zain@example.com" className="w-full bg-white/[0.02] border border-white/5 focus:border-orange-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Laboratory Schedule</label>
                      <select name="preferredTime" value={bookingForm.preferredTime} onChange={handleInputChange} className="w-full bg-[#0b0f19] border border-white/5 focus:border-orange-500/40 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all">
                        <option value="Morning Batch">Morning Batch (09:00 AM - 12:00 PM)</option>
                        <option value="Night Symphony">Night Symphony (07:00 PM - 10:00 PM)</option>
                      </select>
                    </div>

                    <button type="submit" className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black text-[9px] uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg active:scale-98 mt-2">
                      Lock Seat Allocation <Calendar size={12} />
                    </button>
                  </form>
                </>
              ) : (
                /* Success Feedback Notice Overlay */
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                    <Check size={24} />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight text-white">Seat Verified</h3>
                  <p className="text-slate-500 text-xs mt-2 max-w-xs leading-relaxed">
                    Mubarak ho! Aapka table schedule pass secure ho chuka hai. Validation digital mail copy aapke router address par bhej di gayi hai.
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

export default GuestChef;