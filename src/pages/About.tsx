import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT, CONTACT_INFO } from '../content';
import { Letterhead } from '../components/Letterhead';

export const About: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-paper text-charcoal pt-24 pb-16"
    >
      {/* Letterhead Header Block */}
      <Letterhead title="Faraz Khan" eyebrow={ABOUT_CONTENT.tagline} />

      {/* Two Column Layout */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Sticky Stack of Both Portraits (Side-by-side on mobile, stacked on desktop) */}
          <div className="md:col-span-5 grid grid-cols-2 md:flex md:flex-col gap-4 md:gap-8 md:sticky md:top-28">
            
            {/* Image 1: Trial Advocacy View */}
            <div className="relative group overflow-hidden border border-hairline p-2 bg-paper shadow-sm">
              <div className="relative w-full aspect-[4/5] bg-ink overflow-hidden">
                <img
                  src="/founder1.jpg"
                  alt="Faraz Khan - Trial Advocacy"
                  className="w-full h-full object-cover transition-all duration-700 ease-in-out grayscale contrast-[1.08] brightness-[0.95] group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="mt-2.5 flex flex-col xl:flex-row xl:justify-between gap-1 text-[8px] sm:text-[10px] font-mono text-slate uppercase tracking-widest px-1">
                <span className="font-semibold text-charcoal">Trial Advocacy</span>
                <span>Delhi, India</span>
              </div>
            </div>

            {/* Image 2: Chamber Portrait View */}
            <div className="relative group overflow-hidden border border-hairline p-2 bg-paper shadow-sm">
              <div className="relative w-full aspect-[4/5] bg-ink overflow-hidden">
                <img
                  src="/founder2.jpg"
                  alt="Faraz Khan - Chamber Portrait"
                  className="w-full h-full object-cover transition-all duration-700 ease-in-out grayscale contrast-[1.08] brightness-[0.95] group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="mt-2.5 flex flex-col xl:flex-row xl:justify-between gap-1 text-[8px] sm:text-[10px] font-mono text-slate uppercase tracking-widest px-1">
                <span className="font-semibold text-charcoal">Chamber View</span>
                <span>Supreme Court</span>
              </div>
            </div>

          </div>

          {/* Right Column: Scrolling Content */}
          <div className="md:col-span-7 flex flex-col gap-10">
            
            {/* Background Section */}
            <div className="flex flex-col gap-4">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Background
              </span>
              <p className="font-body text-lg sm:text-xl text-charcoal leading-relaxed">
                {ABOUT_CONTENT.bio1}
              </p>
            </div>

            {/* Areas of Depth */}
            <div className="flex flex-col gap-4 border-t border-hairline pt-8">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Areas of Depth
              </span>
              <p className="font-body text-base md:text-lg text-slate leading-relaxed">
                {ABOUT_CONTENT.bio2}
              </p>
            </div>

            {/* Mission (Large Pull-Quote) */}
            <div className="border-l-2 border-brass pl-6 my-4 py-2">
              <p className="font-display text-2xl md:text-3xl italic text-charcoal font-medium leading-relaxed">
                "{ABOUT_CONTENT.mission}"
              </p>
              <span className="font-ui text-[10px] font-semibold tracking-[0.2em] text-brass uppercase mt-2 block">
                Practice Ethos
              </span>
            </div>

            {/* Vision Section */}
            <div className="flex flex-col gap-4 border-t border-hairline pt-8">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Vision
              </span>
              <p className="font-body text-base md:text-lg text-slate leading-relaxed">
                {ABOUT_CONTENT.vision}
              </p>
            </div>

            {/* Education & Qualifications */}
            <div className="flex flex-col gap-4 border-t border-hairline pt-8">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Education & Qualifications
              </span>
              <div className="flex flex-col divide-y divide-hairline">
                {ABOUT_CONTENT.qualifications.map((qual, idx) => (
                  <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-left">
                    <span className="font-display text-base font-semibold text-charcoal">
                      {qual.degree}
                    </span>
                    <span className="font-mono text-xs text-slate uppercase tracking-wider md:text-right">
                      {qual.institution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Closing Line */}
            <div className="border-t border-hairline pt-8 pb-4 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
              <span className="font-mono text-xs text-slate uppercase tracking-wider">
                {ABOUT_CONTENT.footerCaption}
              </span>
              
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-xs font-semibold text-brass hover:underline tracking-widest uppercase"
              >
                Schedule Consultation →
              </a>
            </div>

          </div>

        </div>
      </div>
    </motion.div>
  );
};
