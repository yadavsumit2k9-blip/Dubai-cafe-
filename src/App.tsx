import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Reservation from "./components/Reservation";
import Gallery from "./components/GallerySection";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";
import { Quote } from "lucide-react";

const Testimonials = () => {
    const testimonials = [
        { name: "Julian Vane", role: "Coffee Connoisseur", text: "The Obsidian Cold Brew is unlike anything I've tasted. An architectural masterpiece in liquid form." },
        { name: "Elena Rossi", role: "Food Critic", text: "Vetré Atelier isn't just a café, it's a statement. The attention to detail in the Gilded Croissant is staggering." },
        { name: "Marcus Thorne", role: "Regular", text: "I come for the coffee but stay for the ambiance. It feels like stepping into another world entirely." }
    ];

    return (
        <section className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <Quote className="w-12 h-12 text-gold/20 mx-auto mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {testimonials.map((t, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: i * 0.05, duration: 0.6 }}
                            className="bg-luxury-gray/50 p-10 border border-gold/5 relative group hover:border-gold/20 transition-all will-change-transform gpu-accelerated"
                        >
                            <p className="text-cream/70 italic font-serif text-lg mb-8 leading-relaxed">"{t.text}"</p>
                            <div className="pt-8 border-t border-gold/10">
                                <h5 className="text-gold tracking-[0.2em] uppercase text-xs font-bold mb-1">{t.name}</h5>
                                <span className="text-cream/30 text-[10px] uppercase tracking-widest">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/5 to-transparent pointer-events-none"></div>
        </section>
    );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-luxury-black font-sans text-cream selection:bg-gold selection:text-luxury-black">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[100] origin-left will-change-transform"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* Story Section */}
        <section id="story" className="py-24 md:py-56 bg-luxury-black relative overflow-hidden">
            {/* Background Decorative Text */}
            <div className="absolute top-20 right-0 text-[180px] font-serif opacity-[0.02] text-gold pointer-events-none select-none tracking-tighter uppercase">Vetré</div>
            
            <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 md:gap-32 relative z-10">
                <div className="lg:w-1/2 order-2 lg:order-1 relative">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-6 mb-8"
                    >
                        <div className="w-12 h-[1px] bg-gold"></div>
                        <span className="text-gold uppercase tracking-[0.6em] text-[10px] font-bold block">The Philosophy</span>
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-8xl font-serif font-light mb-12 leading-[0.9] tracking-tighter"
                    >
                        Where <br /><span className="italic text-gold">Architecture</span> <br />
                        Meets The <br /><span className="italic">Alchemist</span>
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-cream/50 leading-relaxed font-display font-light mb-16 max-w-xl"
                    >
                        Vetré Atelier was founded on a simple premise: that coffee deserves a stage as grand as its complexity. Our founders traveled to three continents to find the rarest high-altitude beans, then invited master architects to build a space that honors every drip.
                    </motion.p>
                    
                    <div className="flex flex-wrap gap-12 md:gap-20">
                        {[
                            { val: "100%", label: "Direct Trade" },
                            { val: "24hr", label: "Artisanal Small Batch" }
                        ].map((stat, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 + (i * 0.2), duration: 0.8 }}
                                className="space-y-4 relative group"
                            >
                                <span className="block text-4xl md:text-5xl font-serif text-gold group-hover:text-glow transition-all">{stat.val}</span>
                                <div className="flex items-center space-x-4">
                                    <div className="h-[2px] w-6 bg-gold/30"></div>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-cream/40 font-bold whitespace-nowrap">{stat.label}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
                <motion.div 
                    initial={{ opacity: 0, scale: 1.1, rotate: 2 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:w-1/2 relative order-1 lg:order-2 group will-change-transform"
                >
                    <div className="absolute inset-0 border border-gold/20 translate-x-12 translate-y-12 -z-10 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-1000"></div>
                    <div className="relative overflow-hidden rounded-sm ring-1 ring-white/10">
                        <img 
                            src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=70&w=1000&auto=format&fit=crop" 
                            alt="Coffee Machine Detail"
                            className="w-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black/60 via-transparent to-transparent"></div>
                    </div>
                </motion.div>
            </div>
        </section>

        <Menu />

        {/* Sensory Experience Section */}
        <section className="py-24 md:py-32 bg-luxury-gray relative overflow-hidden">
            {/* Background Texture/Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#C5A059 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
                    <motion.h2 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-4xl md:text-6xl font-serif tracking-tighter"
                    >
                        The <span className="italic text-gold shadow-gold-glow">Senses</span>
                    </motion.h2>
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-[1px] flex-1 bg-gold/10 hidden md:block mx-12 origin-left"
                    ></motion.div>
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 }}
                        className="text-warm-orange text-[10px] uppercase tracking-[0.6em] font-bold"
                    >
                        Immersive Detail
                    </motion.span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {[
                        {                             id: "01", 
                            title: "The Aroma", 
                            desc: "Notes of roasted almond and dark cocoa fill the air, a precursor to the complexity of your first sip.",
                            img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=70&w=800&auto=format&fit=crop"
                        },
                        { 
                            id: "02", 
                            title: "The Sound", 
                            desc: "The rhythmic hum of our master roastery and the soft clink of fine ceramic provide a cinematic backdrop.",
                            img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=70&w=800&auto=format&fit=crop"
                        },
                        { 
                            id: "03", 
                            title: "The Texture", 
                            desc: "Velvety microfoam and the warmth of hand-thrown cups create a tactile luxury you can feel.",
                            img: "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?q=70&w=800&auto=format&fit=crop"
                        }
                    ].map((item, idx) => (
                        <motion.div 
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="group"
                        >
                            <div className="relative h-64 md:h-80 mb-8 overflow-hidden rounded-2xl ring-1 ring-white/10 group-hover:ring-gold/30 transition-all duration-700">
                                <img src={item.img} loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" alt={item.title} />
                                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent"></div>
                                <div className="absolute bottom-6 left-6">
                                    <span className="text-gold font-serif text-2xl">{item.id}.</span>
                                </div>
                            </div>
                            <h3 className="text-xl md:text-2xl font-serif text-cream mb-4 group-hover:text-gold transition-colors">{item.title}</h3>
                            <p className="text-sm text-cream/40 font-display leading-relaxed tracking-wider">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
        </section>
        
        <Gallery />

        {/* Cinematic Atmospheric Section */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden border-y border-white/5">
            <div className="absolute inset-0 z-0">
                <motion.img 
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 4, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=70&w=1600&auto=format&fit=crop" 
                    loading="lazy"
                    className="w-full h-full object-cover opacity-20 grayscale transition-all duration-[3000ms] hover:opacity-40 hover:grayscale-0 cursor-crosshair"
                    referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-luxury-black"></div>
                
                {/* Dynamic blur blobs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 blur-[80px] md:blur-[120px] rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-warm-orange/5 blur-[80px] md:blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>
            <div className="relative z-10 text-center max-w-4xl px-6">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    className="space-y-10"
                >
                    <span className="text-warm-orange text-[10px] uppercase tracking-[1em] font-bold block glow-heavy">The Art of Wait</span>
                    <h2 className="text-6xl md:text-9xl font-serif italic text-cream leading-[0.9]">Slowly <br /> <span className="text-gold shadow-gold-glow">Perfectioned</span></h2>
                    <div className="flex flex-col items-center space-y-6">
                        <div className="h-[1px] w-32 bg-gold/30"></div>
                        <p className="text-cream/30 font-display tracking-[0.4em] text-[10px] uppercase max-w-xs mx-auto leading-loose">Pour-over precision. 240 seconds of artisanal alchemy.</p>
                    </div>
                </motion.div>
            </div>
        </section>

        <Testimonials />

        <Reservation />
      </main>

      <Footer />

      {/* Floating Contact/Location Indicator - Mobile Only */}
      <div className="fixed bottom-6 left-6 z-[100] md:hidden">
          <div className="glass px-4 py-3 rounded-full flex items-center space-x-3 border border-gold/20 shadow-2xl">
              <div className="w-2 h-2 bg-warm-orange rounded-full animate-pulse"></div>
              <span className="text-[8px] uppercase tracking-widest font-bold text-gold">Gate Ave, DIFC</span>
          </div>
      </div>

      {/* Luxury Decorative Elements */}
      <div className="fixed bottom-10 right-10 z-[100] hidden lg:block">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 border border-gold/10 rounded-full flex items-center justify-center p-2"
          >
              <div className="w-full h-full border border-gold/30 rounded-full flex items-center justify-center">
                  <span className="text-[6px] uppercase tracking-[0.4em] text-gold text-center leading-tight">
                      Premium <br /> Experience
                  </span>
              </div>
          </motion.div>
      </div>
    </div>
  );
}
