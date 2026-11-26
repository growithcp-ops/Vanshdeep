import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

// Set to null to hide on landing page per client specs
export function AwardsGallery() {
  return null;
}

// Set to null as client has no testimonials (Do you have client testimonials?: No)
export function Testimonials() {
  return null;
}

export function Insights() {
  const blogs = [
    { 
      title: "Navigating the Residential Property Market in 2026", 
      cat: "Residential", 
      time: "4 min read", 
      img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      desc: "Explore key trends, pricing behaviors, and demographic shifts shaping residential homebuying in the coming year."
    },
    { 
      title: "Key Factors to Consider When Leasing Commercial Spaces", 
      cat: "Commercial", 
      time: "5 min read", 
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
      desc: "A comprehensive checklist for business owners on layout efficiency, zoning rules, and lease negotiations."
    },
    { 
      title: "Maximizing Returns: A Guide to Real Estate Investment", 
      cat: "Investment", 
      time: "3 min read", 
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
      desc: "Understand how to build a diversified property portfolio to secure passive income and long-term capital appreciation."
    }
  ];

  return (
    <section id="insights" className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-display text-obsidian mb-4 md:mb-6 uppercase">Expert Insights</h2>
          <p className="font-serif text-lg md:text-xl italic text-warm-grey">Thoughtful perspectives on luxury living and smart investing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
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
              <div className="w-full h-[240px] sm:h-[280px] md:h-[300px] overflow-hidden mb-5 md:mb-6 relative">
                <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4 font-sans text-[10px] tracking-widest uppercase">
                <span className="text-gold font-medium">{blog.cat}</span>
                <span className="w-1 h-1 bg-warm-grey/50 rounded-full" />
                <span className="text-warm-grey">{blog.time}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-obsidian leading-snug mb-3 md:mb-4 group-hover:text-gold transition-colors duration-300">
                {blog.title}
              </h3>
              <p className="font-sans text-sm text-warm-grey leading-relaxed mb-6 line-clamp-2">
                {blog.desc}
              </p>
              <div className="font-sans text-xs font-semibold uppercase tracking-widest text-gold flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
                Read More <span>→</span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="flex justify-center">
          <LuxuryButton variant="dark" className="w-full sm:w-auto">Explore All Insights</LuxuryButton>
        </div>
      </div>
    </section>
  );
}
