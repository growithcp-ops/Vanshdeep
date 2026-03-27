import { motion, useScroll, useTransform } from "framer-motion";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 2.5 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={ref} id="home" className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
      {/* Background Image with Ken Burns effect and Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[120%]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/60 to-obsidian z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)] z-10" />
        <motion.img 
          animate={{ scale: [1, 1.1] }}
          transition={{ duration: 25, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Luxury Real Estate"
          className="w-full h-full object-cover origin-center"
        />
      </motion.div>

      {/* Vertical decorative line */}
      <motion.div 
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, delay: 2.5, ease: "easeInOut" }}
        className="hidden lg:block absolute left-12 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent z-20 origin-top opacity-50"
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ opacity }}
          className="max-w-4xl"
        >
          <motion.div variants={item} className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-gold" />
            <span className="font-sans text-[10px] md:text-xs text-gold uppercase tracking-[0.4em]">
              Since 2013 | Jaipur's Premier Developer
            </span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl md:text-7xl lg:text-[100px] leading-[1.05] text-white font-display mb-8 text-balance">
            A way of life <br />
            <span className="text-gold-gradient italic font-serif pr-4">built to last.</span>
          </motion.h1>

          <motion.p variants={item} className="text-xl md:text-2xl text-white/80 font-serif font-light mb-12 max-w-xl leading-relaxed">
            Where architectural excellence meets generational trust, creating homes that define modern luxury.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-6">
            <LuxuryButton variant="primary">Explore Luxury Living</LuxuryButton>
            <LuxuryButton variant="ghost">Schedule Private Tour</LuxuryButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 cursor-hover-target"
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-white/50">Discover More</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="text-gold opacity-70" size={20} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}
