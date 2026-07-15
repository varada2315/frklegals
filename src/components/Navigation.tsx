import React, { useState, useEffect } from 'react';
import { NAV_LINKS, CONTACT_INFO } from '../content';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavigationProps {
  currentPage: string;
  onPageChange: (id: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    onPageChange(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out bg-ink/95 backdrop-blur-md border-b border-hairline-dark ${
          isScrolled ? 'py-4 shadow-md' : 'py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo / Wordmark */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 focus:outline-none cursor-pointer group text-left"
          >
            <img 
              src="/logo.jpg" 
              alt="Logo" 
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-contain border border-hairline-dark shadow-sm bg-white group-hover:border-brass transition-colors duration-200" 
            />
            <div className="flex flex-col items-start">
              <span className="font-display text-sm sm:text-base font-semibold tracking-[0.2em] text-paper uppercase transition-colors duration-200 group-hover:text-brass">
                Faraz Khan
              </span>
              <span className="font-ui text-[8px] sm:text-[9px] font-medium tracking-[0.25em] text-paper/60 uppercase mt-0.5">
                Advocate
              </span>
            </div>
          </button>

          {/* Center Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-ui text-[13px] font-medium tracking-widest uppercase transition-all duration-200 relative py-1 cursor-pointer ${
                  currentPage === link.id
                    ? 'text-brass'
                    : 'text-paper/80 hover:text-brass'
                }`}
              >
                {link.label}
                {currentPage === link.id && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brass"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Consult Button (Desktop) */}
          <div className="hidden lg:block">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-brass text-brass font-ui text-[12px] font-medium uppercase tracking-[0.18em] px-5 py-2.5 bg-transparent hover:bg-brass hover:text-ink transition-colors duration-300 relative overflow-hidden"
            >
              Consult Now
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-paper focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X strokeWidth={1.5} size={24} />
            ) : (
              // Three thin horizontal rules as custom menu icon instead of standard hamburger
              <div className="flex flex-col gap-[5px] w-6 justify-center items-end py-1">
                <span className="h-[1.5px] w-6 bg-current" />
                <span className="h-[1.5px] w-5 bg-current" />
                <span className="h-[1.5px] w-4 bg-current" />
              </div>
            )}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink flex flex-col justify-between p-8 pt-28"
          >
            {/* Nav List */}
            <div className="flex flex-col gap-6 max-w-md mx-auto w-full text-center mt-12">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, ease: 'easeOut' }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`font-display text-3xl tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                    currentPage === link.id ? 'text-brass' : 'text-paper hover:text-brass'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>

            {/* Footer details in mobile menu */}
            <div className="flex flex-col items-center gap-6 mb-12">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-xs text-center border border-brass text-brass font-ui text-[13px] font-semibold uppercase tracking-[0.18em] py-3.5 hover:bg-brass hover:text-ink transition-colors duration-300"
              >
                Consult Now
              </a>
              <span className="font-mono text-xs text-slate tracking-widest uppercase">
                {CONTACT_INFO.phone}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
