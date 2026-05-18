import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-luxury-black border-t border-gold/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        
        <div className="space-y-10">
           <a href="/" className="flex items-center space-x-4 group">
            <div className="w-12 h-12 border border-gold/10 rounded-full flex items-center justify-center group-hover:border-gold transition-colors duration-700">
                <Coffee className="w-6 h-6 text-gold group-hover:scale-110 transition-transform duration-500" />
            </div>
            <span className="font-serif text-3xl tracking-[0.5em] font-light italic text-gold uppercase">Vetré</span>
          </a>
          <p className="text-cream/30 font-display text-xs leading-loose tracking-widest max-w-xs uppercase">
            Redefining the café experience through architectural design, artisanal mastery, and a commitment to the extraordinary.
          </p>
          <div className="flex space-x-8 text-gold/40">
            <Instagram className="w-5 h-5 hover:text-warm-orange cursor-pointer transition-all hover:-translate-y-1" />
            <Facebook className="w-5 h-5 hover:text-warm-orange cursor-pointer transition-all hover:-translate-y-1" />
            <Twitter className="w-5 h-5 hover:text-warm-orange cursor-pointer transition-all hover:-translate-y-1" />
          </div>
        </div>

        <div>
          <h4 className="text-warm-orange text-[10px] uppercase tracking-[0.6em] font-bold mb-10">Visit The Atelier</h4>
          <div className="space-y-6 text-cream/40 font-display text-[11px] tracking-widest uppercase mb-10">
            <div className="flex items-start space-x-4">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span className="leading-relaxed">1221 Gate Avenue, <br />Upper East District, Dubai</span>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="w-4 h-4 text-gold" />
              <span>+971 4 555 0192</span>
            </div>
            <div className="flex items-center space-x-4">
              <Mail className="w-4 h-4 text-gold" />
              <span className="lowercase">concierge@vetreatelier.com</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-warm-orange text-[10px] uppercase tracking-[0.6em] font-bold mb-10">Artisan Hours</h4>
          <div className="space-y-6 text-[10px] uppercase tracking-[0.3em] font-bold">
            <div className="flex justify-between items-center group">
              <span className="text-cream/40 group-hover:text-gold transition-colors">Weekdays</span>
              <span className="text-gold">07:00 &mdash; 22:00</span>
            </div>
            <div className="flex justify-between items-center group">
              <span className="text-cream/40 group-hover:text-gold transition-colors">Saturday</span>
              <span className="text-gold">08:00 &mdash; 00:00</span>
            </div>
            <div className="flex justify-between items-center group">
              <span className="text-cream/40 group-hover:text-gold transition-colors">Sunday</span>
              <span className="text-gold">08:00 &mdash; 20:00</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-warm-orange text-[10px] uppercase tracking-[0.6em] font-bold mb-10">The Journal</h4>
          <p className="text-cream/30 text-[10px] uppercase tracking-[0.2em] mb-8 leading-relaxed max-w-[200px]">Join the inner circle for rare roast alerts and atelier events.</p>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="YOUR@EMAIL.COM" 
              className="w-full bg-transparent border-b border-white/10 py-3 text-[10px] uppercase tracking-widest outline-none focus:border-gold transition-all placeholder:opacity-20"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold hover:text-white transition-all transform hover:translate-x-1">
                <Coffee className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/40 uppercase tracking-[0.2em] font-display">
        <div className="flex space-x-12 mb-6 md:mb-0">
            <span>Gate Avenue, DIFC</span>
            <span>+971 4 555 0192</span>
        </div>
        <div className="flex space-x-8 mb-6 md:mb-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Journal</a>
            <a href="#" className="hover:text-white transition-colors">Atelier</a>
        </div>
        <div>© 2024 Vetré Atelier</div>
      </div>
    </footer>
  );
}
