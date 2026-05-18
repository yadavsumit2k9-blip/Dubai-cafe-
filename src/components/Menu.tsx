import { motion } from "motion/react";

const MENU_CATEGORIES = [
  {
    title: "Signature Brews",
    items: [
      { name: "Gold Dust Latte", price: "$14", desc: "House blend with 24k gold flakes and Madagascan vanilla." },
      { name: "Velvet Espresso", price: "$9", desc: "Triple shot over hand-carved ice sphere with citrus zest." },
      { name: "Obsidian Cold Brew", price: "$12", desc: "72-hour cold steep filtered through volcanic rock." },
    ]
  },
  {
    title: "Artisanal Patisserie",
    items: [
      { name: "Midnight Macaron Set", price: "$22", desc: "Six charcoal infused macarons with seasonal filling." },
      { name: "Gilded Croissant", price: "$12", desc: "Multi-layered butter pastry with caramelized honey glaze." },
      { name: "Black Forest Sphere", price: "$18", desc: "Dark chocolate shell, cherry compote, kirsch cream." },
    ]
  },
  {
    title: "Global Rare Finds",
    items: [
      { name: "Geisha Panama 1994", price: "$45", desc: "Limited harvest, jasmine and peach notes. Siphon brewed." },
      { name: "Blue Mountain Reserve", price: "$32", desc: "Batch #03, Jamaica. Velvety body with nutty undertones." },
      { name: "Heritage Kenyan", price: "$18", desc: "Double washed specialty grade. High acidity, floral finish." },
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="flex items-center space-x-4 mb-6"
            >
              <div className="h-[1px] w-8 bg-warm-orange"></div>
              <span className="text-warm-orange uppercase tracking-[0.4em] text-[10px] font-bold">The Gold Selection</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-serif font-light tracking-tighter"
            >
              A Symphony <br /> of <span className="italic text-gold">High Craft</span>
            </motion.h2>
          </div>
          <div className="flex flex-col items-start md:items-end text-left md:text-right">
            <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-cream/40 max-w-xs font-display text-xs leading-loose tracking-widest uppercase mb-6"
            >
                Each creation is an exploration of rare origins and architectural patisserie techniques.
            </motion.p>
            <div className="flex space-x-2">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold/20"></div>
                ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {MENU_CATEGORIES.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-2xl flex flex-col justify-between hover:border-gold/20 transition-all duration-500"
            >
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.4em] text-warm-orange mb-10 font-bold">{category.title}</h3>
                
                <ul className="grid grid-cols-1 gap-y-10">
                    {category.items.map((item, i) => (
                    <motion.li 
                        key={item.name}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (idx * 0.1) + (i * 0.1) }}
                        className="flex flex-col space-y-3 group cursor-pointer"
                    >
                        <div className="flex justify-between items-baseline relative">
                            <span className="text-base font-medium tracking-wide group-hover:text-gold transition-colors duration-500">{item.name}</span>
                            <div className="h-[1px] flex-1 mx-4 bg-white/5 group-hover:bg-gold/40 transition-all duration-700 origin-left scale-x-100 group-hover:scale-x-110"></div>
                            <div className="relative">
                                <span className="text-gold font-serif italic text-xl group-hover:text-glow transition-all duration-500">{item.price.replace('$', '')}</span>
                                <div className="absolute -inset-2 bg-gold/5 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>
                        </div>
                        <span className="text-[11px] text-cream/20 uppercase tracking-[0.2em] font-light group-hover:text-cream/50 transition-colors duration-500 max-w-[80%]">
                            {item.desc}
                        </span>
                    </motion.li>
                    ))}
                </ul>
              </div>
              
              <div 
                onClick={() => {
                  const el = document.getElementById('reservation');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-12 text-[10px] uppercase tracking-widest text-white/30 italic group-hover:text-gold transition-colors cursor-pointer"
              >
                View Full Selection &rarr;
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Menu Image */}
        <div className="mt-24 relative h-[600px] rounded-sm overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent z-10"></div>
             <motion.img 
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=70&w=1200&auto=format&fit=crop" 
                loading="lazy"
                className="w-full h-full object-cover grayscale-[0.2] contrast-125 will-change-transform"
                referrerPolicy="no-referrer"
             />
             <div className="absolute bottom-12 left-12 z-20">
                <p className="text-4xl md:text-6xl font-serif font-light text-cream mb-4">Crafting the <br /> <span className="italic text-gold">Exceptional</span></p>
                <button 
                  onClick={() => {
                    const btn = document.activeElement as HTMLElement;
                    if (btn) {
                        const originalText = btn.innerText;
                        btn.innerText = "Downloading...";
                        setTimeout(() => {
                           btn.innerText = "Check your folder";
                           setTimeout(() => btn.innerText = originalText, 3000);
                        }, 1500);
                    }
                  }}
                  className="text-xs uppercase tracking-[0.4em] text-gold border-b border-gold pb-2 hover:tracking-[0.6em] transition-all"
                >
                  Download Full Menu
                </button>
             </div>
        </div>
      </div>
    </section>
  );
}
