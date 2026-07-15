import React from 'react';
import { motion } from 'framer-motion';
import { PRACTICE_AREAS, CONTACT_INFO } from '../content';
import { Letterhead } from '../components/Letterhead';

export const PracticeAreas: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-paper text-charcoal pt-24 pb-16"
    >
      {/* Header Block */}
      <Letterhead title="Areas of Practice" eyebrow="PRACTICE AREAS" />

      {/* List Layout with alternating layout */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 mt-12 flex flex-col">
        {PRACTICE_AREAS.map((area, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={area.id}
              className="w-full border-t border-hairline py-16 flex flex-col md:flex-row items-center gap-12 group"
            >
              {/* Layout Rhythm Control */}
              <div 
                className={`w-full flex flex-col md:flex-row items-center gap-12 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Text Block */}
                <div className="flex-1 flex flex-col gap-4 text-left">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-brass">
                      0{area.id}.
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold text-charcoal group-hover:text-brass transition-colors duration-200">
                      {area.title}
                    </h3>
                  </div>
                  <p className="font-body text-base md:text-lg text-slate leading-relaxed">
                    {area.longDesc}
                  </p>
                  <div className="pt-2">
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui text-xs font-semibold tracking-wider text-brass uppercase hover:underline"
                    >
                      Enquire Regarding {area.title} →
                    </a>
                  </div>
                </div>

                {/* Grayscale Stock Image */}
                <div className="w-full md:w-[320px] aspect-[3/2] md:aspect-[4/3] border border-hairline p-1.5 bg-paper shadow-sm overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-ink overflow-hidden relative">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out grayscale contrast-[1.05] brightness-[0.95] group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* End of list boundary line */}
        <div className="border-t border-hairline w-full mb-16" />

        {/* End-of-page CTA */}
        <div className="text-center max-w-xl mx-auto py-8">
          <h4 className="font-display text-2xl md:text-3xl font-medium text-charcoal mb-4">
            Discuss which of these applies to your matter
          </h4>
          <p className="font-body text-base text-slate mb-8 leading-relaxed">
            Every case requires a custom litigation plan. Reach out directly to discuss your legal queries in confidence.
          </p>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 bg-brass border border-brass text-ink font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:bg-transparent hover:text-brass transition-all duration-300"
          >
            Consult Now
          </a>
        </div>
      </div>
    </motion.div>
  );
};
