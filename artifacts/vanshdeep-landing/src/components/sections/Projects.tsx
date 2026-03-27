import { motion, useScroll, useTransform } from "framer-motion";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="relative">
      {/* Project 1: THE AURA */}
      <ProjectPanel 
        title="THE AURA"
        tagline={<>Elevated Living<br/>Grounded in Nature</>}
        eyebrow="Now Launching"
        features={["75+ World-Class Amenities", "Sky Screen Entertainment", "Naturopathy & Ayurveda", "75% Green Sanctuary"]}
        location="Jagatpura Extension, Jaipur"
        imagePath={`${import.meta.env.BASE_URL}images/aura-exterior.png`}
        theme="light"
      />
      
      {/* Project 2: VISION 204 */}
      <ProjectPanel 
        title="VISION 204"
        tagline={<>Invest Smart,<br/>Earn Smarter</>}
        eyebrow="Possession Soon"
        features={["Grand Studio Apartments", "Assured Rental Returns", "Fully Furnished Luxury", "Sample Flat Ready"]}
        location="Pratap Nagar, Jaipur"
        imagePath={`${import.meta.env.BASE_URL}images/vision-interior.png`}
        theme="dark"
        reverse
      />
    </section>
  );
}

function ProjectPanel({ title, tagline, eyebrow, features, location, imagePath, theme, reverse = false }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const isLight = theme === 'light';

  return (
    <div ref={ref} className={cn("min-h-screen flex items-center py-24 overflow-hidden relative", isLight ? "bg-ivory text-obsidian" : "bg-obsidian text-white")}>
      <div className={cn("max-w-[1400px] w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10")}>
        
        {/* Image Column */}
        <div className={cn("relative h-[60vh] lg:h-[80vh] w-full rounded-tr-[100px] rounded-bl-[100px] overflow-hidden shadow-2xl", reverse ? "lg:order-2" : "")}>
          <motion.div style={{ y, height: "130%" }} className="absolute inset-0 origin-center">
            <div className="absolute inset-0 bg-black/20 z-10" />
            <img src={imagePath} alt={title} className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Content Column */}
        <div className={cn("flex flex-col justify-center", reverse ? "lg:order-1" : "")}>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-block border border-gold px-4 py-1 rounded-full mb-8">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold font-medium">{eyebrow}</span>
            </div>
            
            <h2 className="font-display text-6xl md:text-8xl mb-4 tracking-tight">{title}</h2>
            <h3 className={cn("font-serif text-3xl md:text-5xl italic mb-12", isLight ? "text-charcoal" : "text-gold")}>
              {tagline}
            </h3>

            <div className="w-24 h-[1px] bg-gold mb-12" />

            <ul className="space-y-6 mb-16">
              {features.map((feature: string, i: number) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.6 }}
                  className="flex items-center gap-4 font-sans text-sm md:text-base tracking-wide"
                >
                  <span className="text-gold text-lg">✦</span>
                  <span className={isLight ? "text-obsidian/80" : "text-white/80"}>{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <LuxuryButton variant={isLight ? "dark" : "primary"}>Explore Project</LuxuryButton>
              <span className="font-sans text-xs tracking-[0.1em] text-warm-grey uppercase">
                {location}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
