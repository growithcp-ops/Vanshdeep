import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Stats", href: "#legacy" },
    { label: "Services", href: "#projects" },
    { label: "Founder", href: "#leadership" },
    { label: "Vision", href: "#vision-mission" },
    { label: "Insights", href: "#insights" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 2.5 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out border-b border-transparent",
          scrolled 
            ? "bg-obsidian/90 backdrop-blur-xl border-white/10 py-3 md:py-4 shadow-2xl" 
            : "bg-transparent py-4 md:py-8"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <a href="#home" className="text-lg sm:text-2xl font-display text-gold tracking-[0.25em] sm:tracking-widest cursor-pointer shrink-0">
            ECITYPROPERTYS
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="font-sans text-[11px] text-white/80 uppercase tracking-[0.2em] hover:text-gold transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </a>
            ))}
          </div>

          <div className="hidden lg:block shrink-0">
            <a href="https://wa.me/918495920048" target="_blank" rel="noopener noreferrer">
              <LuxuryButton variant="ghost" className="px-6 py-3 text-[10px]">
                WhatsApp Us
              </LuxuryButton>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-gold p-2 -mr-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 12H21M3 6H21M13 18H21" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-obsidian/98 backdrop-blur-xl flex flex-col min-h-[100svh] overflow-y-auto"
          >
            <button 
              className="absolute top-5 right-4 text-gold p-2"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="flex min-h-[100svh] flex-col justify-center px-6 py-24">
              <div className="mb-10 text-center">
                <a href="#home" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl tracking-[0.25em] text-gold">
                  ECITYPROPERTYS
                </a>
              </div>

              <div className="flex flex-col items-stretch gap-3">
                {navLinks.map((link, i) => (
                <motion.a 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  key={link.label} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center font-display text-3xl text-white hover:text-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8"
              >
                <a href="https://wa.me/918495920048" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                  <LuxuryButton variant="primary" className="w-full">
                    WhatsApp Us
                  </LuxuryButton>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
