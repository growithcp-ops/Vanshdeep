import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

export function Leadership() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);

  return (
    <section id="leadership" className="bg-gradient-to-br from-obsidian to-[#111113] py-32 relative overflow-hidden" ref={containerRef}>
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-display text-gold mb-6 uppercase tracking-wider">Visionary Leadership</h2>
          <p className="font-serif text-xl md:text-2xl text-warm-grey max-w-2xl mx-auto italic">
            Generational wisdom meets innovative vision
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-12 md:gap-0 mt-12 mb-32">
          
          {/* Leader 1 */}
          <motion.div style={{ y: y1 }} className="relative z-20 md:mr-[-40px] md:-mt-12 w-full max-w-md">
            <div className="bg-[#1C1C1E] border border-white/5 p-8 md:p-12 shadow-2xl relative group hover:-translate-y-2 transition-transform duration-700">
              <div className="absolute top-4 left-4 text-gold/10 text-9xl font-serif leading-none select-none">"</div>
              
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-2 border-gold/50 p-2 mb-8 group-hover:border-gold transition-colors duration-500 relative">
                <div className="absolute inset-0 rounded-full border border-gold/30 animate-[spin_10s_linear_infinite]" />
                <img 
                  src={`${import.meta.env.BASE_URL}images/leader-pradeep.png`} 
                  alt="Pradeep Tolani" 
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              <div className="text-center mb-8 relative z-10">
                <h3 className="font-sans text-xl text-white tracking-[0.15em] mb-2 uppercase">Pradeep Tolani</h3>
                <p className="font-sans text-[11px] text-gold tracking-[0.3em] uppercase">Managing Director</p>
              </div>
              
              <div className="w-12 h-[1px] bg-white/10 mx-auto mb-8" />
              
              <p className="font-serif text-lg md:text-xl text-warm-grey italic text-center leading-relaxed relative z-10">
                "We have always believed that real estate is not just about constructing buildings, it is about creating trust that lasts generations."
              </p>
            </div>
          </motion.div>

          {/* Leader 2 */}
          <motion.div style={{ y: y2 }} className="relative z-10 w-full max-w-md">
            <div className="bg-[#1C1C1E] border border-white/5 p-8 md:p-12 shadow-2xl relative group hover:-translate-y-2 transition-transform duration-700">
              <div className="absolute top-4 left-4 text-gold/10 text-9xl font-serif leading-none select-none">"</div>
              
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-2 border-gold/50 p-2 mb-8 group-hover:border-gold transition-colors duration-500 relative">
                <div className="absolute inset-0 rounded-full border border-gold/30 animate-[spin_10s_linear_infinite_reverse]" />
                <img 
                  src={`${import.meta.env.BASE_URL}images/leader-vansh.png`} 
                  alt="Vansh Tolani" 
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              <div className="text-center mb-8 relative z-10">
                <h3 className="font-sans text-xl text-white tracking-[0.15em] mb-2 uppercase">Vansh Tolani</h3>
                <p className="font-sans text-[11px] text-gold tracking-[0.3em] uppercase">Chief Executive Officer</p>
              </div>
              
              <div className="w-12 h-[1px] bg-white/10 mx-auto mb-8" />
              
              <p className="font-serif text-lg md:text-xl text-warm-grey italic text-center leading-relaxed relative z-10">
                "Our commitment is to every family that trusts us with their most significant investment — their home."
              </p>
            </div>
          </motion.div>

        </div>

        <div className="flex justify-center">
          <LuxuryButton variant="ghost">Meet The Complete Team</LuxuryButton>
        </div>
      </div>
    </section>
  );
}
