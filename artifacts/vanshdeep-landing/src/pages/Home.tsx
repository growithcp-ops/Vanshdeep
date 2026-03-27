import { useState } from "react";
import { motion } from "framer-motion";
import { SmoothScroll, CustomCursor } from "@/components/core/Animations";
import { LoadingScreen } from "@/components/core/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Projects } from "@/components/sections/Projects";
import { Leadership } from "@/components/sections/Leadership";
import { VisionMission } from "@/components/sections/VisionMission";
import { AwardsGallery, Testimonials, Insights } from "@/components/sections/MediaAndSocial";
import { FloatingCTA } from "@/components/ui/FloatingCTA";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <SmoothScroll>
      <CustomCursor />
      <LoadingScreen onComplete={() => setLoading(false)} />
      
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        <Navbar />
        
        <main>
          <Hero />
          <Stats />
          <Projects />
          <Leadership />
          <VisionMission />
          <AwardsGallery />
          <Testimonials />
          <Insights />
          
          {/* Brand Statement Section (Inline for simplicity) */}
          <section className="bg-obsidian py-40 min-h-screen flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_60%)]" />
            
            <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="w-32 h-32 border border-gold/30 rounded-full flex items-center justify-center mb-16 relative"
              >
                <div className="absolute inset-2 border border-gold/10 rounded-full" />
                <span className="font-display text-4xl text-gold">VG</span>
              </motion.div>

              <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold to-transparent mb-12" />

              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl text-gold-gradient tracking-widest leading-tight mb-16"
              >
                "Authenticity is our cornerstone,<br/>Trust is our foundation."
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.6 }}
                className="font-serif text-lg md:text-xl text-warm-grey leading-loose max-w-3xl"
              >
                Since 2013, Vanshdeep has been committed to delivering high-quality projects marked by timely possession, innovative design, and meticulous planning. Every project is a testament to our belief that great architecture and genuine care for our customers go hand in hand.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 1 }}
                className="mt-20 inline-flex items-center justify-center border border-gold/30 rounded-full px-8 py-3"
              >
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">EST. 2013</span>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
        <FloatingCTA />
      </div>
    </SmoothScroll>
  );
}
