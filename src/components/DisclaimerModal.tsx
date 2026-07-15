import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DisclaimerModalProps {
  isOpen: boolean;
  onAgree: () => void;
}

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ isOpen, onAgree }) => {
  const handleDecline = () => {
    // Redirect away to standard search engine if they decline the disclaimer
    window.location.href = 'https://www.google.com';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop blur & overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/90 backdrop-blur-md cursor-not-allowed"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-2xl bg-paper border border-hairline dark:border-hairline-dark p-6 md:p-10 text-left shadow-2xl flex flex-col gap-6 z-10 my-8"
          >
            {/* Double Border Detail around disclaimer */}
            <div className="border border-hairline p-6 md:p-8 flex flex-col gap-6 relative">
              {/* Decorative corner brackets for legal style */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-brass" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-brass" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-brass" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-brass" />

              {/* Logo/Emblem */}
              <div className="flex justify-center mb-2">
                <img 
                  src="/logo.jpg" 
                  alt="Advocate Faraz Khan Logo" 
                  className="h-14 w-14 object-contain rounded-full border border-hairline shadow-sm bg-white" 
                />
              </div>

              {/* Header */}
              <div className="text-center">
                <h2 className="font-display text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-brass">
                  Disclaimer
                </h2>
                <span className="font-mono text-[9px] text-slate tracking-widest uppercase mt-1 block">
                  Bar Council of India Regulations
                </span>
              </div>

              {/* Content text */}
              <div className="font-body text-sm md:text-base text-charcoal flex flex-col gap-4 leading-relaxed overflow-y-auto max-h-[30vh] pr-2">
                <p className="font-semibold text-charcoal">
                  As per the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising their legal services in any form or manner.
                </p>
                <p className="text-slate">
                  By accessing and continuing to browse this website, you acknowledge and confirm that you are seeking information relating to Advocate Faraz Khan, a practicing Advocate before the Hon'ble Supreme Court of India and the Founder of FRK Legals, entirely on your own initiative. You further confirm that there has been no solicitation, invitation, advertisement, inducement, or personal communication by Advocate Faraz Khan, FRK Legals, or any of its members prompting you to visit this website.
                </p>
                <p className="text-slate italic border-t border-hairline pt-3">
                  If you wish to consult with Advocate Faraz Khan, you may contact him directly through his contact number:{' '}
                  <span className="font-mono font-semibold text-brass tracking-wider not-italic">+91 99586 37824</span>.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4 border-t border-hairline pt-6">
                <button
                  onClick={onAgree}
                  className="flex-1 py-3 bg-brass border border-brass text-ink font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:bg-transparent hover:text-brass transition-all duration-300 text-center cursor-pointer"
                >
                  I Agree & Enter
                </button>
                <button
                  onClick={handleDecline}
                  className="flex-1 py-3 bg-transparent border border-hairline text-slate font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:bg-ink hover:text-paper hover:border-ink transition-all duration-300 text-center cursor-pointer"
                >
                  Decline & Exit
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
