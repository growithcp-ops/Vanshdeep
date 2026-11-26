import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

export function Leadership() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);

  return (
    <section id="leadership" className="bg-gradient-to-br from-obsidian to-[#111113] py-20 md:py-32 relative overflow-hidden" ref={containerRef}>
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-3xl md:text-6xl font-display text-gold mb-4 md:mb-6 uppercase tracking-[0.08em] md:tracking-wider">Founder & Principal</h2>
          <p className="font-serif text-lg md:text-2xl text-warm-grey max-w-2xl mx-auto italic">
            Expert guidance for your real estate journey
          </p>
        </motion.div>

        <div className="flex justify-center items-center mt-10 md:mt-12 mb-14 md:mb-20">
          
          {/* Founder Card */}
          <motion.div style={{ y }} className="relative z-20 w-full max-w-2xl">
            <div className="bg-[#1C1C1E] border border-white/5 p-8 sm:p-12 md:p-16 shadow-2xl relative group hover:-translate-y-1 transition-transform duration-700 rounded-none">
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 text-gold/10 text-7xl sm:text-9xl font-serif leading-none select-none">"</div>
              
              <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden border-2 border-gold/50 p-2 mb-6 md:mb-8 group-hover:border-gold transition-colors duration-500 relative">
                <div className="absolute inset-0 rounded-full border border-gold/30 animate-[spin_12s_linear_infinite]" />
                <img 
                  src={`${import.meta.env.BASE_URL}images/founder-bhanu.png`} 
                  alt="Bhanu Sekhar S" 
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              <div className="text-center mb-6 md:mb-8 relative z-10">
                <h3 className="font-sans text-xl sm:text-2xl text-white tracking-[0.12em] sm:tracking-[0.15em] mb-2 uppercase">Bhanu Sekhar S</h3>
                <p className="font-sans text-[12px] text-gold tracking-[0.3em] uppercase">Founder & Principal Consultant</p>
              </div>
              
              <div className="w-12 h-[1px] bg-white/10 mx-auto mb-6 md:mb-8" />
              
              <p className="font-serif text-lg sm:text-xl md:text-2xl text-warm-grey italic text-center leading-relaxed relative z-10 max-w-lg mx-auto">
                "We don't just close transactions; we build lifelong relationships grounded in clarity, trust, and exceptional service."
              </p>
            </div>
          </motion.div>

        </div>

        <div className="flex justify-center">
          <a href="https://wa.me/918495920048" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto text-center">
            <LuxuryButton variant="ghost" className="w-full sm:w-auto">Schedule Free Consultation</LuxuryButton>
          </a>
        </div>
      </div>
    </section>
  );
}
