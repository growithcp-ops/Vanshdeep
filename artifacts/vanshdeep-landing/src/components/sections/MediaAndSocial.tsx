import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

// Combine Awards, Testimonials, News, Insights into one file for clean organization
export function AwardsGallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  
  const awards = [
    { title: "Excellence in Real Estate", year: "2024" },
    { title: "Business Titans of the Year", year: "2023" },
    { title: "Innovation & Green Development", year: "2024" },
    { title: "Rajasthan Visionary Award", year: "2025" },
    { title: "Best Luxury Project", year: "2023" },
  ];

  return (
    <section className="bg-white py-32 text-obsidian relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-display mb-6">Recognized For Lasting Excellence</h2>
        <p className="font-sans text-warm-grey">Industry honors that validate our commitment to quality</p>
      </div>

      <div className="overflow-hidden cursor-grab active:cursor-grabbing pl-6 lg:pl-[calc((100vw-1280px)/2)]" ref={emblaRef}>
        <div className="flex gap-8 pb-12">
          {awards.map((award, i) => (
            <div key={i} className="flex-[0_0_85%] md:flex-[0_0_40%] lg:flex-[0_0_28%] min-w-0">
              <div className="bg-white border border-gold/20 p-10 h-full flex flex-col items-center justify-center text-center hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 group relative">
                <div className="absolute inset-0 border border-gold opacity-0 group-hover:opacity-100 scale-[0.95] group-hover:scale-100 transition-all duration-500 pointer-events-none" />
                
                <img 
                  src={`${import.meta.env.BASE_URL}images/award-trophy.png`} 
                  alt="Award" 
                  className="w-32 h-32 object-contain mb-8 group-hover:scale-110 transition-transform duration-700 drop-shadow-xl"
                />
                <div className="w-12 h-[1px] bg-gold mb-6" />
                <h3 className="font-serif text-xl leading-snug mb-8">{award.title}</h3>
                <div className="mt-auto bg-gold/10 text-gold font-sans text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full">
                  {award.year}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });
  
  const testimonials = [
    { name: "Ms. Priya Sharma & Family", quote: "Choosing Vanshdeep Group was one of the best decisions we ever made. The quality of construction and attention to detail is simply unmatched in Jaipur." },
    { name: "Mr. Shailendra Jadon & Family", quote: "From day one, the team's professionalism and transparency gave us complete confidence. Our home was delivered on time, as promised." },
    { name: "Ms. Nirmala Bagdi & Family", quote: "The amenities at The Aura are beyond anything we imagined. Our family feels genuinely elevated every single day." }
  ];

  return (
    <section className="bg-ivory py-32 relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-center items-center overflow-hidden">
         <span className="text-[800px] font-serif leading-none text-obsidian select-none">"</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-20 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-display text-obsidian mb-6 uppercase">Living Proof of a Lasting Way of Life</h2>
        <p className="font-serif text-xl italic text-warm-grey">The trust of 500+ families is our greatest achievement</p>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex items-center gap-6 py-12 px-6 lg:px-[10vw]">
          {testimonials.map((t, i) => (
            <div key={i} className="flex-[0_0_100%] md:flex-[0_0_60%] lg:flex-[0_0_40%] min-w-0 transition-transform duration-500">
              <div className="bg-white p-12 shadow-xl border border-obsidian/5 relative">
                <div className="flex justify-center mb-8 gap-1">
                  {[1,2,3,4,5].map(star => (
                    <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="#D4AF37"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
                <p className="font-serif text-lg md:text-xl text-obsidian italic text-center mb-10 leading-relaxed">"{t.quote}"</p>
                <div className="text-center border-t border-obsidian/10 pt-8">
                  <h4 className="font-sans font-semibold text-obsidian text-sm tracking-widest uppercase mb-1">{t.name}</h4>
                  <p className="font-sans text-[11px] text-warm-grey uppercase tracking-wider">Homeowner since 2022</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  const blogs = [
    { title: "Top 5 Investment Tips for Studio Apartments", cat: "Investment", time: "4 min read", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop" },
    { title: "How Quality Construction Impacts Long-Term Value", cat: "Real Estate", time: "5 min read", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop" },
    { title: "How Reputed Developers Ensure On-Time Delivery", cat: "Development", time: "3 min read", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <section className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display text-obsidian mb-6 uppercase">Expert Insights</h2>
          <p className="font-serif text-xl italic text-warm-grey">Thoughtful perspectives on luxury living and smart investing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {blogs.map((blog, i) => (
            <motion.a 
              href="#" 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="group block"
            >
              <div className="w-full h-[300px] overflow-hidden mb-6 relative">
                <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex items-center gap-4 mb-4 font-sans text-[10px] tracking-widest uppercase">
                <span className="text-gold font-medium">{blog.cat}</span>
                <span className="w-1 h-1 bg-warm-grey/50 rounded-full" />
                <span className="text-warm-grey">{blog.time}</span>
              </div>
              <h3 className="font-serif text-2xl text-obsidian leading-snug mb-4 group-hover:text-gold transition-colors duration-300">
                {blog.title}
              </h3>
              <p className="font-sans text-sm text-warm-grey leading-relaxed mb-6 line-clamp-2">
                Discover strategic insights for maximizing returns on your real estate investment in today's dynamic market landscape.
              </p>
              <div className="font-sans text-xs font-semibold uppercase tracking-widest text-gold flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
                Read More <span>→</span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="flex justify-center">
          <LuxuryButton variant="dark">Explore All Insights</LuxuryButton>
        </div>
      </div>
    </section>
  );
}
