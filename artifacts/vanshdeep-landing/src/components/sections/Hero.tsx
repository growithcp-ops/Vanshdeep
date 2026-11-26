import { motion, useScroll, useTransform, type Variants } from "framer-motion";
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

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 2.5 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-28 lg:h-screen lg:min-h-[800px] lg:py-0">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ opacity }}
          className="max-w-4xl"
        >
          <motion.div variants={item} className="mb-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="h-[1px] w-10 sm:w-12 bg-gold" />
            <span className="font-sans text-[9px] sm:text-xs text-gold uppercase tracking-[0.28em] sm:tracking-[0.4em]">
              ECITYPROPERTYS | Premium Real Estate Solutions
            </span>
          </motion.div>

          <motion.h1 variants={item} className="mb-6 text-[clamp(3rem,14vw,6.25rem)] leading-[0.98] text-white font-display text-balance sm:mb-8">
            Find it. Love it. <br />
            <span className="text-gold-gradient italic font-serif pr-2 sm:pr-4">Own it.</span>
          </motion.h1>

          <motion.p variants={item} className="mb-10 max-w-xl font-serif text-lg leading-relaxed text-white/80 sm:text-xl md:text-2xl md:mb-12">
            Buying and selling residential & commercial properties with absolute trust and transparency.
          </motion.p>

          <motion.div variants={item} className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <a href="#projects" className="w-full sm:w-auto">
              <LuxuryButton variant="primary" className="w-full">Explore Services</LuxuryButton>
            </a>
            <a href="https://wa.me/918495920048" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <LuxuryButton variant="ghost" className="w-full">WhatsApp Consultant</LuxuryButton>
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 z-20 cursor-hover-target sm:flex lg:bottom-12 lg:gap-4"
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
