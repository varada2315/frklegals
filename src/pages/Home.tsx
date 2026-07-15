import React from 'react';
import { motion } from 'framer-motion';
import { TICKER_CITATIONS, PRACTICE_AREAS, CASE_RESULTS, CONTACT_INFO, HOME_CONTENT } from '../content';
import { Letterhead } from '../components/Letterhead';

interface HomeProps {
  onPageChange: (id: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  // Pull first 3 cases for the featured section
  const featuredCases = CASE_RESULTS.slice(0, 3);
  // Pull first 3 practice areas for the preview cards (we will display 3 on home, or all 6? The prompt says "Grid of 6 cards (2 rows x 3, stacks to 1 column on mobile)")
  const homePracticeAreas = PRACTICE_AREAS;

  const handleLinkClick = (id: string) => {
    onPageChange(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-paper text-charcoal"
    >
      {/* 1. HERO SECTION (Full Viewport Height, Dark Theme) */}
      <section className="relative min-h-screen bg-ink text-paper flex flex-col justify-between overflow-hidden">
        {/* Desaturated background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale opacity-8 mix-blend-luminosity pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=80')",
          }}
        />

        {/* Top Spacer or Small Letterhead motif inside Hero */}
        <div className="pt-8">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-5xl mx-auto px-4"
          >
            <Letterhead title="SUPREME COURT OF INDIA" eyebrow="PRACTISING ADVOCATE" className="border-none py-4 text-paper" />
          </motion.div>
        </div>

        {/* Center Content */}
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center flex-grow py-12 z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-ui text-xs font-semibold tracking-[0.25em] text-brass uppercase mb-4"
          >
            {HOME_CONTENT.heroEyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col items-center gap-3 mb-6 select-none"
          >
            <span className="font-display text-4xl sm:text-6xl md:text-8xl font-semibold tracking-[-0.01em] text-paper leading-none">
              {HOME_CONTENT.heroTitle}
            </span>
            <span className="font-ui text-lg sm:text-2xl md:text-3xl font-medium tracking-[0.25em] text-brass uppercase mt-1">
              Advocate
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-slate uppercase tracking-widest mt-2 max-w-xl text-center leading-relaxed px-6">
              BJMC (Jamia Millia Islamia) &bull; LL.B (Rohilkhand University) &bull; LL.M (University of Kashmir)
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-body text-base sm:text-lg md:text-xl italic text-paper/70 max-w-2xl leading-relaxed mb-10"
          >
            {HOME_CONTENT.heroSubtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
          >
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-brass border border-brass text-ink font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:bg-transparent hover:text-brass transition-all duration-300 text-center"
            >
              Consult Now
            </a>
            <button
              onClick={() => handleLinkClick('case-results')}
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-hairline-dark text-paper font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:border-brass hover:text-brass transition-all duration-300 cursor-pointer"
            >
              View Case Results
            </button>
          </motion.div>
        </div>

        {/* Bottom Ticking Citation Marquee */}
        <div className="w-full border-t border-hairline-dark bg-ink/90 py-4 select-none overflow-hidden z-10">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {/* Double the list for infinite looping feel */}
            {[...TICKER_CITATIONS, ...TICKER_CITATIONS].map((citation, idx) => (
              <span
                key={idx}
                className="font-mono text-xs text-slate tracking-widest uppercase mx-8 flex items-center gap-3 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brass/60" />
                {citation}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION BAND */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-b border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Left Intro Text */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
              {HOME_CONTENT.introEyebrow}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
              {HOME_CONTENT.introHeading}
            </h2>
            <p className="font-body text-lg text-slate leading-relaxed">
              {HOME_CONTENT.introParagraph}
            </p>
          </div>

          {/* Right Pull-stats block */}
          <div className="md:col-span-5 flex flex-col divide-y divide-hairline border-y border-hairline py-4 md:mt-8">
            <div className="py-4 flex flex-col gap-1">
              <span className="font-mono text-xs text-slate uppercase tracking-wider">Experience</span>
              <span className="font-display text-xl font-semibold text-charcoal">Practising since 2020</span>
            </div>
            <div className="py-4 flex flex-col gap-1">
              <span className="font-mono text-xs text-slate uppercase tracking-wider">Core Practice</span>
              <span className="font-display text-xl font-semibold text-charcoal">Constitutional & Criminal Matters</span>
            </div>
            <div className="py-4 flex flex-col gap-1">
              <span className="font-mono text-xs text-slate uppercase tracking-wider">Key Outcomes</span>
              <span className="font-display text-xl font-semibold text-charcoal">Multiple PILs — Relief Secured</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS PREVIEW */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-b border-hairline">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-3">
            <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
              AREAS OF PRACTICE
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-charcoal">
              Considered representation across constitutional and criminal law
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homePracticeAreas.map((area) => (
              <div
                key={area.id}
                onClick={() => handleLinkClick('practice-areas')}
                className="group relative border border-hairline p-8 flex flex-col justify-between h-[220px] hover:border-brass transition-all duration-300 cursor-pointer select-none bg-paper hover:shadow-sm"
              >
                {/* Visual top border line sweep on hover */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-brass group-hover:w-full transition-all duration-300 ease-out" />
                
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs text-brass">0{area.id}</span>
                  <h3 className="font-display text-xl font-semibold text-charcoal group-hover:text-brass transition-colors duration-200">
                    {area.title}
                  </h3>
                  <p className="font-body text-sm text-slate line-clamp-3 leading-relaxed">
                    {area.shortDesc}
                  </p>
                </div>

                <div className="font-ui text-xs font-medium tracking-wider text-brass uppercase flex items-center gap-1 mt-4">
                  View Practice Areas <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED MATTERS */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-b border-hairline">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-3">
            <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
              REPRESENTATIVE MATTERS
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
              Featured Cause List
            </h2>
          </div>

          {/* Docket Rows */}
          <div className="flex flex-col border-t border-hairline">
            {featuredCases.map((item, idx) => (
              <div
                key={idx}
                onClick={() => handleLinkClick('case-results')}
                className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-hairline cursor-pointer select-none hover:bg-slate/5 transition-all duration-300 px-2"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 flex-grow">
                  {/* Left Column: Citation */}
                  <span className="font-mono text-sm font-medium text-brass group-hover:underline w-full md:w-[260px] group-hover:translate-x-1 transition-transform duration-300">
                    {item.citation}
                  </span>
                  
                  {/* Middle Column: Note */}
                  <span className="font-body text-base text-slate group-hover:text-charcoal transition-colors duration-200">
                    {item.note}
                  </span>
                </div>

                {/* Right Column: Category */}
                <span className="font-mono text-xs text-slate uppercase tracking-widest mt-2 md:mt-0">
                  {item.category}
                </span>
              </div>
            ))}
          </div>

          {/* Link to all cases */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => handleLinkClick('case-results')}
              className="border border-brass text-brass font-ui text-[12px] font-semibold uppercase tracking-[0.18em] px-8 py-3.5 hover:bg-brass hover:text-ink transition-colors duration-300 cursor-pointer"
            >
              View Full Cause List
            </button>
          </div>
        </div>
      </section>

      {/* 5. MISSION STRIP (Dark Band) */}
      <section className="bg-ink text-paper py-20 px-6 text-center select-none relative overflow-hidden">
        <div className="max-w-4xl mx-auto z-10 relative">
          <p className="font-display text-2xl sm:text-3xl md:text-4xl italic text-paper/90 leading-relaxed font-light">
            "To give legal relief — considered, constitutional, and complete."
          </p>
        </div>
      </section>

      {/* 6. CTA BEFORE FOOTER */}
      <section className="py-24 px-6 md:px-12 text-center max-w-3xl mx-auto">
        <div className="flex flex-col items-center gap-8">
          <h2 className="font-display text-3xl md:text-5xl font-medium text-charcoal">
            Discuss your matter in confidence.
          </h2>
          <p className="font-body text-base md:text-lg text-slate max-w-xl leading-relaxed">
            Reach out to schedule an advisory consultation regarding constitutional petitions, trial defense, or corporate financial matters.
          </p>
          <div className="flex flex-col items-center gap-4">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-brass border border-brass text-ink font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:bg-transparent hover:text-brass transition-all duration-300"
            >
              Consult Now
            </a>
            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="font-mono text-sm text-slate hover:text-brass transition-colors duration-200"
            >
              {CONTACT_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
