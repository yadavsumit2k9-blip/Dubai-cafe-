import { motion, AnimatePresence } from "motion/react";
import { Coffee, Menu as MenuIcon, X, Phone, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Story", href: "#story" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reservation", href: "#reservation" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "py-3 md:py-4 glass border-b shadow-2xl" : "py-6 md:py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="/" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center group-hover:border-gold transition-all duration-700 overflow-hidden relative">
             <div className="absolute inset-0 bg-gold/5 group-hover:bg-gold/10"></div>
             <Coffee className="w-4 h-4 text-gold group-hover:scale-110 transition-transform duration-500" />
          </div>
          <span className="font-serif text-2xl tracking-[0.5em] font-light italic text-gold uppercase transition-all group-hover:tracking-[0.6em]">
            Vetré
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] uppercase tracking-[0.4em] font-bold text-cream/40 hover:text-warm-orange transition-all duration-300 relative group flex items-center"
            >
              <span className="w-1.5 h-[1px] bg-warm-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left mr-2"></span>
              {link.name}
            </a>
          ))}
          <a
            href="#reservation"
            className="px-8 py-2.5 border border-gold/40 rounded-full text-[9px] uppercase tracking-[0.3em] font-bold hover:bg-gold hover:text-black transition-all duration-500 shadow-lg hover:shadow-gold/20"
          >
            Concierge
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gold"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 bg-luxury-black z-40 flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-serif tracking-widest text-cream hover:text-gold"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setMobileMenuOpen(false)}
              className="px-10 py-4 border border-gold text-gold ring-1 ring-gold/20"
            >
              Reservation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
