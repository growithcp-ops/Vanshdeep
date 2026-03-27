import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { Facebook, Instagram, Linkedin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/5 pt-24 pb-8 relative overflow-hidden">
      {/* Decorative subtle background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-gold/5 to-transparent blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-20">
          
          {/* Col 1 */}
          <div>
            <h2 className="text-2xl font-display text-gold tracking-widest mb-4">VANSHDEEP</h2>
            <p className="text-[11px] font-sans text-warm-grey uppercase tracking-[0.2em] mb-8">
              Building Legacies Since 2013
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin, Phone].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-warm-grey hover:border-gold hover:text-gold transition-all duration-300 hover:-translate-y-1">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="font-sans text-[11px] text-white uppercase tracking-[0.2em] mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              {['Home', 'About Us', 'Career', 'Rent', 'The Aura', 'Vision 204'].map(link => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-warm-grey hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="font-sans text-[11px] text-white uppercase tracking-[0.2em] mb-6">Policies</h3>
            <ul className="flex flex-col gap-4">
              {['Terms & Conditions', 'Privacy Policy', 'Disclaimer', 'RERA Disclaimer'].map(link => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-warm-grey hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="font-sans text-[11px] text-white uppercase tracking-[0.2em] mb-6">Stay Updated</h3>
            <div className="flex flex-col gap-4 mb-8">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 px-6 py-4 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 rounded-none placeholder:text-warm-grey"
              />
              <LuxuryButton variant="primary" className="w-full px-0">
                Subscribe
              </LuxuryButton>
            </div>
            <div className="space-y-2 text-sm text-warm-grey font-sans">
              <p>Corporate Office: A-6, Ashish Vihar,</p>
              <p>Main Mahal Road, Jagatpura, Jaipur</p>
              <p className="pt-2 text-white">Call: +91 74282 44244</p>
              <p className="text-white">info@vanshdeepgroup.com</p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-warm-grey">
            &copy; 2025 Vanshdeep Group. All Rights Reserved.
          </p>
          <p className="text-xs font-sans text-warm-grey">
            Designed by Designs & Words
          </p>
        </div>
      </div>
    </footer>
  );
}
