import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from = 0, to, duration = 2.5 }: { from?: number, to: number, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toLocaleString('en-IN');
          }
        }
      });
      return () => controls.stop();
    }
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{from}</span>;
}

export function Stats() {
  const stats = [
    { value: 13, suffix: "+", label: "Years of Trust" },
    { value: 500000, suffix: "+", label: "Sq.Ft. Built" },
    { value: 750000, suffix: "+", label: "Sq.Ft. Under Development" },
    { value: 19, suffix: "+", label: "Projects Delivered" },
    { value: 500, suffix: "+", label: "Families Thriving" },
    { value: 2, suffix: "+", label: "Ongoing Projects" },
  ];

  return (
    <section className="bg-obsidian py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-display text-gold tracking-[0.2em] uppercase mb-6">
            A Legacy In Numbers
          </h2>
          <p className="font-serif text-xl md:text-2xl text-warm-grey italic">
            Every number reflects lives and investments built to last.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              className="text-center group p-8 rounded-2xl border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all duration-500"
            >
              <div className="font-serif text-6xl md:text-[80px] leading-none text-white mb-4 flex items-center justify-center">
                <Counter to={stat.value} />
                <span className="text-gold font-sans font-light text-5xl md:text-6xl ml-1">{stat.suffix}</span>
              </div>
              <div className="font-sans text-sm tracking-[0.15em] text-warm-grey uppercase group-hover:text-gold transition-colors duration-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
