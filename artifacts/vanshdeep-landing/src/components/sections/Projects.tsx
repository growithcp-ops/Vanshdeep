import { motion, useScroll, useTransform } from "framer-motion";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="relative">
      {/* Service 1: BUYING & SELLING */}
      <ProjectPanel 
        title="BUY & SELL"
        tagline={<>Find Your Perfect Space,<br/>Residential & Commercial</>}
        eyebrow="Core Expertise"
        features={[
          "Residential Sales & Acquisition", 
          "Commercial Property Brokerage", 
          "Premium Listing Marketing & Promotion", 
          "Highly Target-Driven Property Match"
        ]}
        location="Residential & Commercial Sales"
        imagePath={`${import.meta.env.BASE_URL}images/aura-exterior.png`}
        theme="light"
      />
      
      {/* Service 2: RENTALS & LEASING */}
      <ProjectPanel 
        title="RENT & LEASE"
        tagline={<>Optimize Value,<br/>Simplify Placement</>}
        eyebrow="Leasing Verticals"
        features={[
          "Luxury Residential Rentals & Leasing", 
          "High-Yield Commercial Space Leasing", 
          "Complete Property Management for Owners", 
          "End-to-End Tenant Onboarding Support"
        ]}
        location="Leasing & Rentals Management"
        imagePath={`${import.meta.env.BASE_URL}images/vision-interior.png`}
        theme="dark"
        reverse
      />

      {/* Service 3: CONSULTING & LEGAL */}
      <ProjectPanel 
        title="ADVISE & DOCUMENT"
        tagline={<>Strategic Guidance,<br/>Seamless Transactions</>}
        eyebrow="Advisory Services"
        features={[
          "Real Estate Investment Consulting", 
          "Legal Documentation Assistance", 
          "Seamless Transaction & Closing Coordination", 
          "Development & Construction Project Consulting"
        ]}
        location="Investment & Legal Documentation"
        imagePath={`${import.meta.env.BASE_URL}images/vision-bg.png`}
        theme="light"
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
    <div ref={ref} className={cn("flex items-center py-16 md:py-24 overflow-hidden relative", isLight ? "bg-ivory text-obsidian" : "bg-obsidian text-white")}>
      <div className={cn("max-w-[1400px] w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center relative z-10")}>
        
        {/* Image Column */}
        <div className={cn("relative h-[320px] sm:h-[420px] lg:h-[80vh] w-full rounded-tr-[56px] rounded-bl-[56px] sm:rounded-tr-[72px] sm:rounded-bl-[72px] lg:rounded-tr-[100px] lg:rounded-bl-[100px] overflow-hidden shadow-2xl", reverse ? "lg:order-2" : "")}>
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
            <div className="inline-block border border-gold px-4 py-1 rounded-full mb-6 md:mb-8">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold font-medium">{eyebrow}</span>
            </div>
            
            <h2 className="font-display text-4xl sm:text-6xl md:text-8xl mb-3 md:mb-4 tracking-tight">{title}</h2>
            <h3 className={cn("font-serif text-2xl sm:text-3xl md:text-5xl italic mb-8 md:mb-12 leading-tight", isLight ? "text-charcoal" : "text-gold")}>
              {tagline}
            </h3>

            <div className="w-20 md:w-24 h-[1px] bg-gold mb-8 md:mb-12" />

            <ul className="space-y-4 md:space-y-6 mb-10 md:mb-16">
              {features.map((feature: string, i: number) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.6 }}
                  className="flex items-start gap-3 md:gap-4 font-sans text-sm md:text-base tracking-wide"
                >
                  <span className="text-gold text-lg mt-0.5">✦</span>
                  <span className={isLight ? "text-obsidian/80" : "text-white/80"}>{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a href="https://wa.me/918495920048" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <LuxuryButton variant={isLight ? "dark" : "primary"} className="w-full">Enquire Now</LuxuryButton>
              </a>
              <span className="font-sans text-[11px] sm:text-xs tracking-[0.1em] text-warm-grey uppercase">
                {location}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
