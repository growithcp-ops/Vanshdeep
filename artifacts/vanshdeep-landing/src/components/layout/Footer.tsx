import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { Instagram, Phone } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Stats', href: '#legacy' },
    { label: 'Services', href: '#projects' },
    { label: 'Founder', href: '#leadership' },
    { label: 'Vision', href: '#vision-mission' },
    { label: 'Insights', href: '#insights' }
  ];

  return (
    <footer className="bg-obsidian border-t border-white/5 pt-16 md:pt-24 pb-8 relative overflow-hidden">
      {/* Decorative subtle background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-gold/5 to-transparent blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-8 mb-12 md:mb-20">
          
          {/* Col 1 */}
          <div>
            <h2 className="text-2xl font-display text-gold tracking-widest mb-4">ECITYPROPERTYS</h2>
            <p className="text-[11px] font-sans text-warm-grey uppercase tracking-[0.2em] mb-6">
              Find it. Love it. Own it.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://instagram.com/ecitypropertys" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-warm-grey hover:border-gold hover:text-gold transition-all duration-300 hover:-translate-y-1">
                <Instagram size={16} />
              </a>
              <a href="https://wa.me/918495920048" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-warm-grey hover:border-gold hover:text-gold transition-all duration-300 hover:-translate-y-1">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="font-sans text-[11px] text-white uppercase tracking-[0.2em] mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="font-sans text-sm text-warm-grey hover:text-gold hover:translate-x-1 transition-all duration-300 inline-block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="font-sans text-[11px] text-white uppercase tracking-[0.2em] mb-6">Policies</h3>
            <ul className="flex flex-col gap-4">
              {['Terms & Conditions', 'Privacy Policy', 'Disclaimer'].map(link => (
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
            <div className="flex flex-col gap-3 md:gap-4 mb-6 md:mb-8">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 px-4 sm:px-6 py-3.5 md:py-4 text-sm text-white focus:outline-none focus:border-gold transition-colors duration-300 rounded-none placeholder:text-warm-grey"
              />
              <LuxuryButton variant="primary" className="w-full px-0">
                Subscribe
              </LuxuryButton>
            </div>
            <div className="space-y-2 text-sm text-warm-grey font-sans">
              <p>Corporate Office:</p>
              <p>Bengaluru, Karnataka, India</p>
              <p className="pt-2 text-white">Call/WhatsApp: +91 84959 20048</p>
              <p className="text-white">ecitypropertys@gmail.com</p>
            </div>
          </div>

        </div>

        <div className="pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 text-center md:text-left">
          <p className="text-xs font-sans text-warm-grey">
            &copy; 2026 ECITYPROPERTYS. All Rights Reserved.
          </p>
          <p className="text-xs font-sans text-warm-grey">
            Designed with Premium Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
