import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Calendar, Users, Clock, ArrowRight, Loader2 } from "lucide-react";

export default function Reservation() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section id="reservation" className="py-24 md:py-32 bg-luxury-gray relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        <div className="flex flex-col space-y-12 bg-gold text-black p-10 md:p-16 rounded-3xl shadow-[0_32px_64px_-16px_rgba(197,160,89,0.3)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blur-[60px] md:blur-[100px] rounded-full -mr-40 -mt-40 pointer-events-none group-hover:scale-125 transition-transform duration-1000"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
                <div>
                   <h3 className="text-3xl md:text-5xl font-serif leading-tight mb-2 tracking-tighter">
                    Secure your <br /> <span className="italic">table tonight.</span>
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60">
                        Limited evening seatings
                    </p>
                </div>
                <div className="w-12 h-12 border border-black/20 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 opacity-60" />
                </div>
            </div>

            <div className="h-px w-full bg-black/10 mb-12"></div>

            <form className="space-y-10">
                <div className="space-y-8">
                    <div className="border-b border-black/20 pb-4 flex justify-between items-center group/item cursor-pointer hover:border-black transition-colors duration-500">
                        <div>
                            <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-1">Select Date</span>
                            <span className="text-xs font-bold uppercase tracking-[0.2em]">May 19, 2024</span>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-2 transition-all" />
                    </div>
                    <div className="border-b border-black/20 pb-4 flex justify-between items-center group/item cursor-pointer hover:border-black transition-colors duration-500">
                        <div>
                            <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-1">Preferred Time</span>
                            <div className="flex items-center space-x-2">
                                <span className="text-xs font-bold uppercase tracking-[0.2em]">8:30 PM</span>
                                <span className="text-[9px] bg-black/10 px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">Available</span>
                            </div>
                        </div>
                         <ArrowRight className="w-4 h-4 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-2 transition-all" />
                    </div>
                </div>

                <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting || isSuccess}
                    onClick={handleSubmit}
                    className="w-full bg-black text-white py-6 rounded-2xl text-[11px] uppercase tracking-[0.4em] font-bold shadow-2xl hover:shadow-black/60 transition-all mt-4 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                    type="button"
                >
                    {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : isSuccess ? (
                        <div className="flex items-center space-x-2">
                            <Check className="w-4 h-4 text-gold" />
                            <span>Confirmed</span>
                        </div>
                    ) : (
                        "Confirm Booking"
                    )}
                </motion.button>
            </form>
          </div>
        </div>

        <div className="flex flex-col space-y-12">
          <div className="max-w-md">
             <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-warm-orange uppercase tracking-[0.5em] text-[10px] font-bold block mb-6"
            >
              Concierge Service
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-serif font-light mb-8 text-cream"
            >
              The <span className="italic text-gold">Atelier</span> Experience
            </motion.h2>
            <p className="text-cream/40 font-display text-sm leading-relaxed mb-10">
              Beyond the roast, we offer a curated environment for those who seek silence, synergy, and superior craft. Our concierge handles every detail of your visit.
            </p>
            <ul className="space-y-4">
                {["Private Tasting Rooms", "Valet Concierge", "Member Lounge Access"].map((item) => (
                    <li key={item} className="flex items-center space-x-3 text-[11px] uppercase tracking-widest text-gold font-medium">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
