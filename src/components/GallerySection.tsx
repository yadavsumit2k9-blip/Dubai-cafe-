import { motion } from "motion/react";

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2671&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2669&auto=format&fit=crop"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative Branding Side Text */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:block"
      >
        <div className="flex items-center space-x-4 -rotate-90 origin-left opacity-20">
            <span className="text-[10px] uppercase tracking-[1em] font-bold text-gold">Vetré Atelier</span>
            <div className="w-20 h-[1px] bg-gold"></div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-cream">DIFC / Dubai</span>
        </div>
      </motion.div>

      <div className="px-6 mb-24 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
        >
            <h2 className="text-4xl md:text-7xl font-serif mb-6 md:mb-0 tracking-tighter">Visual <br /><span className="italic text-gold">Anthology</span></h2>
            <div className="absolute -top-10 -left-10 text-[100px] font-serif opacity-[0.03] pointer-events-none text-gold italic">Gallery</div>
        </motion.div>
        <div className="flex flex-col items-center md:items-end">
            <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-warm-orange text-xs uppercase tracking-[0.6em] font-bold mb-4"
            >
                Perspective
            </motion.span>
            <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
                className="w-32 md:w-64 h-[1px] bg-gradient-to-l from-gold/50 to-transparent origin-right" 
            />
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 px-6 max-w-7xl mx-auto overflow-hidden">
        {GALLERY_IMAGES.map((src, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ 
                duration: 0.8, 
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1]
            }}
            className="relative group aspect-[4/5] overflow-hidden bg-luxury-gray cursor-pointer rounded-2xl border border-white/5 shadow-2xl"
          >
            <motion.img 
              whileHover={{ scale: 1.1, rotate: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src={src} 
              alt="Cafe Detail"
              loading="lazy"
              className="w-full h-full object-cover transition-all duration-1000 opacity-30 group-hover:opacity-100 hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/20 rounded-2xl transition-all duration-700"></div>
            
            <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 font-display text-[10px] uppercase tracking-[0.4em] text-white">
                View Detail &mdash; {i + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
