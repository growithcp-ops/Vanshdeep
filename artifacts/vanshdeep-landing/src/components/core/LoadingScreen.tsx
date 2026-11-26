import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    const displayDuration = isMobile ? 1200 : 2500;
    const exitDuration = isMobile ? 500 : 1000;
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, exitDuration); // Wait for exit animation
    }, displayDuration);
    return () => clearTimeout(timer);
  }, [isMobile, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-obsidian"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-7xl font-display text-gold tracking-[0.16em] md:tracking-[0.2em] mb-6 md:mb-8 text-center">
              ECITYPROPERTYS
            </h1>
            
            <div className="w-48 md:w-64 h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 bottom-0 w-full bg-gold origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-5 md:mt-6 font-sans text-[10px] md:text-xs tracking-[0.24em] md:tracking-[0.3em] text-warm-grey uppercase"
            >
              Curating Luxury
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
