import React from 'react';
import { PRACTICE_AREAS, CONTACT_INFO } from '../content';

interface FooterProps {
  onPageChange: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onPageChange }) => {
  const handleLinkClick = (id: string) => {
    onPageChange(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-paper dark:bg-ink text-charcoal dark:text-paper pt-12 pb-8 border-t border-hairline dark:border-hairline-dark transition-all duration-300">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Double Hairline Rule (Signature of Judgement Order) */}
        <div className="w-full flex flex-col gap-[4px] mb-12">
          <div className="h-[2px] bg-hairline dark:bg-hairline-dark w-full" />
          <div className="h-[1px] bg-hairline dark:bg-hairline-dark w-full" />
        </div>

        {/* Centered Logo Emblem */}
        <div className="flex justify-center mb-10">
          <img 
            src="/logo.jpg" 
            alt="Advocate Faraz Khan Logo" 
            className="h-14 w-14 object-contain rounded-full border border-hairline dark:border-hairline-dark shadow-sm bg-white" 
          />
        </div>

        {/* 3 Columns Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center md:text-left mb-12 border-b border-hairline dark:border-hairline-dark pb-10">
          
          {/* Column 1: Practice Areas */}
          <div className="flex flex-col gap-3">
            <h3 className="font-ui text-[11px] font-semibold tracking-[0.2em] uppercase text-brass mb-1">
              Practice Areas
            </h3>
            <ul className="flex flex-col gap-2">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <button
                    onClick={() => handleLinkClick('practice-areas')}
                    className="font-ui text-xs text-slate hover:text-brass transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                  >
                    {area.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Contact Details */}
          <div className="flex flex-col gap-3">
            <h3 className="font-ui text-[11px] font-semibold tracking-[0.2em] uppercase text-brass mb-1">
              Contact & Counsel
            </h3>
            <p className="font-mono text-xs text-slate tracking-wider">
              Phone: {CONTACT_INFO.phone}
            </p>
            <p className="font-ui text-xs text-slate">
              Location: {CONTACT_INFO.location}
            </p>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui text-xs text-brass hover:underline tracking-wider uppercase mt-1 inline-block"
            >
              Message on WhatsApp →
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui text-xs text-brass hover:underline tracking-wider uppercase mt-1 inline-block"
            >
              LinkedIn Profile →
            </a>
          </div>

          {/* Column 3: The Editorial Motto */}
          <div className="flex flex-col justify-center items-center md:items-end gap-2 md:text-right">
            <p className="font-display text-lg italic text-slate font-medium max-w-xs leading-relaxed">
              "Every matter deserves a fair hearing."
            </p>
            <span className="font-ui text-[10px] tracking-widest text-brass uppercase font-semibold mt-1">
              Supreme Court of India
            </span>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="font-mono text-[11px] text-slate">
            © {new Date().getFullYear()} Faraz Khan, Advocate. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => handleLinkClick('about')}
              className="font-ui text-[11px] text-slate hover:text-brass uppercase tracking-widest"
            >
              About
            </button>
            <span className="text-hairline">|</span>
            <button
              onClick={() => handleLinkClick('contact')}
              className="font-ui text-[11px] text-slate hover:text-brass uppercase tracking-widest"
            >
              Contact
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
