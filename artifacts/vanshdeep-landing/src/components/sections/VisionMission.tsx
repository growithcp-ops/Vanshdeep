import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function VisionMission() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  
  const yLeft = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const yRight = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="vision-mission" ref={ref} className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* VISION PANEL */}
      <div className="relative min-h-[70svh] md:min-h-[800px] flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-hidden group">
        <motion.div style={{ y: yLeft }} className="absolute inset-0 w-full h-[115%] md:h-[120%] z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-obsidian/90 to-gold/10 z-10 mix-blend-multiply" />
          <img src={`${import.meta.env.BASE_URL}images/vision-bg.png`} alt="Vision" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-20 bg-white/5 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 md:p-16 shadow-2xl max-w-lg"
        >
          <p className="font-sans text-[10px] text-gold tracking-[0.3em] uppercase mb-6">Vision</p>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-6 md:mb-8 leading-tight">Our Guiding Belief</h2>
          <div className="space-y-4 md:space-y-6 font-sans text-sm md:text-base text-white/80 leading-7 md:leading-[2] font-light">
            <p>Our vision is to set a benchmark where construction and lifestyle truly go hand in hand.</p>
            <p>Where every structure is as strong inside as it is beautiful outside.</p>
            <p>Where engineering and aesthetics come together to create homes that last for generations.</p>
          </div>
        </motion.div>
      </div>

      {/* MISSION PANEL */}
      <div className="relative min-h-[70svh] md:min-h-[800px] flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-hidden group">
        <motion.div style={{ y: yRight }} className="absolute inset-0 w-full h-[115%] md:h-[120%] z-0">
          <div className="absolute inset-0 bg-gradient-to-bl from-obsidian/90 to-gold/10 z-10 mix-blend-multiply" />
          <img src={`${import.meta.env.BASE_URL}images/mission-bg.png`} alt="Mission" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="relative z-20 bg-white/5 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 md:p-16 shadow-2xl max-w-lg"
        >
          <p className="font-sans text-[10px] text-gold tracking-[0.3em] uppercase mb-6">Mission</p>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-6 md:mb-8 leading-tight">Our Commitment</h2>
          <div className="space-y-4 md:space-y-6 font-sans text-sm md:text-base text-white/80 leading-7 md:leading-[2] font-light">
            <p>Our mission is to build homes and investments that go far beyond meeting today's needs.</p>
            <p>We aim to create spaces that enhance the way people live every day.</p>
            <p>Every structure is designed with longevity, comfort, and value at its core — a way of life built to last.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
