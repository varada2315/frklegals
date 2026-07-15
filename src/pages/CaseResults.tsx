import React from 'react';
import { motion } from 'framer-motion';
import { CASE_RESULTS } from '../content';
import { Letterhead } from '../components/Letterhead';

export const CaseResults: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-paper text-charcoal pt-24 pb-16"
    >
      {/* Header Block */}
      <Letterhead title="Case Results" eyebrow="NOTABLE MATTERS" />

      {/* Intro and Disclaimer */}
      <div className="max-w-4xl mx-auto px-6 text-center mt-12 flex flex-col gap-3">
        <p className="font-body text-lg text-charcoal leading-relaxed max-w-2xl mx-auto">
          A selection of matters handled, presented here in the interest of transparency about the nature and range of practice.
        </p>
        <p className="font-body text-xs italic text-slate max-w-xl mx-auto mt-2">
          Disclaimer: Case outcomes depend on the facts and circumstances of each matter; past results do not guarantee future outcomes.
        </p>
      </div>

      {/* Cause List Table Container */}
      <div className="max-w-4xl mx-auto px-6 mt-16">
        <div className="border-t border-hairline flex flex-col">
          
          {/* Header Row (Hidden on small viewports) */}
          <div className="hidden md:flex items-center justify-between py-4 border-b border-hairline px-4 select-none">
            <span className="font-ui text-[10px] font-semibold tracking-widest text-slate uppercase w-[240px]">
              Citation / Case Name
            </span>
            <span className="font-ui text-[10px] font-semibold tracking-widest text-slate uppercase flex-grow">
              Nature of Matter / Context
            </span>
            <span className="font-ui text-[10px] font-semibold tracking-widest text-slate uppercase w-[150px] text-right">
              Practice Area
            </span>
          </div>

          {/* Rows */}
          {CASE_RESULTS.map((row, idx) => (
            <div
              key={idx}
              className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-hairline px-4 transition-all duration-300 hover:bg-ink/[0.03] select-none"
            >
              {/* Left Column: Citation */}
              <div className="w-full md:w-[240px] mb-2 md:mb-0 pr-4">
                <span className="font-mono text-sm md:text-base font-medium text-charcoal group-hover:text-brass group-hover:underline decoration-brass underline-offset-4 transition-colors duration-200 uppercase break-words">
                  {row.citation}
                </span>
              </div>

              {/* Middle Column: Note */}
              <div className="flex-grow mb-3 md:mb-0 group-hover:translate-x-1 transition-transform duration-300">
                <span className="font-body text-base text-slate group-hover:text-charcoal transition-colors duration-200">
                  {row.note}
                </span>
              </div>

              {/* Right Column: Category Tag */}
              <div className="w-full md:w-[150px] md:text-right">
                <span className="inline-block font-mono text-xs text-slate border border-hairline px-2.5 py-1 bg-paper group-hover:border-brass/40 group-hover:text-brass transition-all duration-300 uppercase tracking-widest">
                  {row.category}
                </span>
              </div>
            </div>
          ))}

        </div>

        {/* Confidentiality Footer Strip */}
        <div className="mt-16 border border-hairline p-6 text-center bg-paper/50 select-none">
          <p className="font-body text-sm text-slate italic leading-relaxed max-w-2xl mx-auto">
            "Money laundering (PMLA), prevention of corruption, and white-collar crime matters handled are held in strict confidence and are not listed publicly."
          </p>
        </div>
      </div>
    </motion.div>
  );
};
