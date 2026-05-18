import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 h-[120%] will-change-transform"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/90 via-luxury-black/40 to-luxury-black z-10 md:bg-gradient-to-b md:from-luxury-black/80 md:via-luxury-black/40 md:to-luxury-black" />
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=60&w=1200&auto=format&fit=crop"
          alt="Luxury Cafe Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-32 pb-40 md:pb-32 flex flex-col justify-end min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="max-w-3xl text-left relative">
                {/* Subtle behind header glow */}
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
                
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex items-center space-x-4 mb-6 md:mb-8"
                >
                    <span className="text-warm-orange text-[9px] md:text-[10px] uppercase tracking-[0.6em] font-bold whitespace-nowrap">Est. 1994 &mdash; Dubai</span>
                    <div className="h-[1px] w-12 md:w-20 bg-warm-orange/30"></div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.9] md:leading-[0.85] tracking-tighter uppercase mb-8 md:mb-12 relative z-10"
                >
                    CRAFTED <br />
                    <span className="italic text-gold text-glow">Momentum.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="text-base md:text-xl text-cream/50 font-display font-light leading-relaxed max-w-lg mb-0"
                >
                    An architectural sanctuary where artisanal mastery meets the pinnacle of luxury coffee craft.
                </motion.p>
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-64 h-80 relative rounded-t-full overflow-hidden border border-white/10 p-1 bg-white/5 hidden lg:block group"
            >
                <div className="w-full h-full bg-luxury-gray rounded-t-full flex items-center justify-center relative overflow-hidden">
                    <motion.div 
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 z-0"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=70&w=800&auto=format&fit=crop" 
                            className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
                            alt="Signature Roast"
                            referrerPolicy="no-referrer"
                        />
                    </motion.div>
                    <div className="relative z-10 text-gold opacity-80 text-[10px] uppercase tracking-[0.4em] text-center font-bold">
                        Signature <br/> Roast
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent"></div>
                </div>
            </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 md:mt-16 flex flex-col sm:flex-row gap-4 md:gap-6"
        >
          <a 
            href="#menu"
            className="px-8 md:px-10 py-4 md:py-5 bg-gold text-black uppercase tracking-[0.3em] font-bold text-[10px] md:text-[11px] shadow-2xl hover:bg-gold-light transition-all text-center"
          >
            Explore Collection
          </a>
          <a 
            href="#story"
            className="px-8 md:px-10 py-4 md:py-5 border border-white/10 text-cream uppercase tracking-[0.3em] font-medium text-[10px] md:text-[11px] hover:bg-white/5 transition-all text-center"
          >
            The Atelier
          </a>
        </motion.div>
      </div>

      {/* Hero Stats */}
      <div className="absolute bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6 flex justify-between items-end border-t border-white/5 pt-8 hidden sm:flex">
        <div className="flex space-x-6 md:space-x-12">
          {[
            { num: "01.", label: "Ethically Sourced" },
            { num: "02.", label: "Master Roastery" },
            { num: "03.", label: "Award Winning" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + (i * 0.2), duration: 0.8 }}
              className="text-left"
            >
              <span className="block text-2xl font-serif text-gold mb-1">{stat.num}</span>
              <span className="text-[10px] uppercase tracking-widest text-cream/40">{stat.label}</span>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 1 }}
            className="flex items-center space-x-1 mb-2"
        >
            {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-gold text-gold" />
            ))}
            <span className="ml-2 text-[10px] uppercase tracking-widest text-cream/40 italic">Michelin Recommended</span>
        </motion.div>
      </div>

      {/* Floating Light Effect */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" 
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/10 blur-[100px] md:blur-[150px] rounded-full pointer-events-none" 
      />
    </section>
  );
}
