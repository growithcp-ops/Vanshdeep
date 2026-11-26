import { useEffect, useState, useRef, type ComponentProps, type ReactElement, type MouseEvent as ReactMouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ReactLenis } from '@studio-freight/react-lenis';
import { useIsMobile } from '@/hooks/use-mobile';

type LenisChildren = ComponentProps<typeof ReactLenis>['children'];

export function SmoothScroll({ children }: { children: LenisChildren }) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
    
    const updateEnabled = () => {
      const isDesktopSize = window.innerWidth >= 1024;
      setEnabled(isDesktopSize && hoverMedia.matches);
    };
    
    updateEnabled();

    const updateMousePosition = (e: globalThis.MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: globalThis.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-hover-target')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('resize', updateEnabled);
    hoverMedia.addEventListener('change', updateEnabled);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', updateEnabled);
      hoverMedia.removeEventListener('change', updateEnabled);
    };
  }, []);

  if (!enabled) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-gold pointer-events-none z-[99999] mix-blend-difference flex items-center justify-center"
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: isHovering ? 1.8 : 1,
        backgroundColor: isHovering ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
        borderColor: isHovering ? 'rgba(212, 175, 55, 0.4)' : 'rgba(212, 175, 55, 1)',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 28, mass: 0.5 }}
    >
      {isHovering && (
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-1 h-1 bg-gold rounded-full" 
        />
      )}
    </motion.div>
  );
}

export function Magnetic({ children }: { children: ReactElement }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(hoverMedia.matches);
    updateEnabled();
    hoverMedia.addEventListener('change', updateEnabled);
    return () => hoverMedia.removeEventListener('change', updateEnabled);
  }, []);

  const handleMouse = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.div
      style={{ position: "relative" }}
      ref={ref}
      onMouseMove={enabled ? handleMouse : undefined}
      onMouseLeave={enabled ? reset : undefined}
      animate={enabled ? { x, y } : { x: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
}
