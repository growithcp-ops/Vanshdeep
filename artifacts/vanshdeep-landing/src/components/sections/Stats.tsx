import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ from = 0, to, duration = 2.5 }: { from?: number, to: number, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (!inView) {
      return undefined;
    }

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
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{from}</span>;
}

export function Stats() {
  const stats = [
    { value: 12, suffix: "+", label: "Years of Experience" },
    { value: 150, suffix: "+", label: "Properties Closed" },
    { value: 350, suffix: "+", label: "Happy Families" },
    { value: 50, suffix: "+", label: "Premium Rentals" },
    { value: 24, suffix: "/7", label: "Active Consulting" },
    { value: 100, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <section id="legacy" className="bg-obsidian py-20 md:py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-14 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-display text-gold tracking-[0.14em] md:tracking-[0.2em] uppercase mb-4 md:mb-6">
            A Legacy In Numbers
          </h2>
          <p className="font-serif text-lg md:text-2xl text-warm-grey italic">
            Every number reflects lives and investments built to last.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              className="text-center group rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 hover:border-white/10 transition-all duration-500"
            >
              <div className="font-serif text-5xl sm:text-6xl md:text-[80px] leading-none text-white mb-3 sm:mb-4 flex items-center justify-center">
                <Counter to={stat.value} />
                <span className="text-gold font-sans font-light text-4xl sm:text-5xl md:text-6xl ml-1">{stat.suffix}</span>
              </div>
              <div className="font-sans text-xs sm:text-sm tracking-[0.12em] sm:tracking-[0.15em] text-warm-grey uppercase group-hover:text-gold transition-colors duration-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
