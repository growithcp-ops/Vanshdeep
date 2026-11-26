import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingCTA() {
  return (
    <motion.a
      href="https://wa.me/918495920048"
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3, duration: 0.5, type: "spring" }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-tr from-[#D4AF37] to-[#E5C158] rounded-full flex items-center justify-center text-obsidian shadow-[0_10px_40px_rgba(212,175,55,0.4)] z-[90] hover:scale-110 transition-transform duration-300 group cursor-hover-target"
    >
      <div className="absolute inset-0 rounded-full border border-gold animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
      <Phone size={22} className="fill-obsidian group-hover:animate-bounce" />
    </motion.a>
  );
}
