import React from 'react';

interface LetterheadProps {
  title?: string;
  eyebrow?: string;
  className?: string;
}

export const Letterhead: React.FC<LetterheadProps> = ({
  title = 'IN THE SUPREME COURT OF INDIA',
  eyebrow,
  className = '',
}) => {
  return (
    <div className={`w-full max-w-5xl mx-auto text-center px-4 py-8 select-none ${className}`}>
      {/* Top Double Hairline Rule */}
      <div className="w-full flex flex-col gap-[4px] mb-6">
        <div className="h-[2px] bg-hairline dark:bg-hairline-dark w-full transition-all duration-700 ease-out" />
        <div className="h-[1px] bg-hairline dark:bg-hairline-dark w-full transition-all duration-700 ease-out" />
      </div>

      {/* Emblem/Logo */}
      <div className="flex justify-center mb-4">
        <img 
          src="/logo.jpg" 
          alt="Advocate Faraz Khan Logo" 
          className="h-16 w-16 md:h-20 md:w-20 object-contain rounded-full border border-hairline dark:border-hairline-dark shadow-sm bg-white" 
        />
      </div>

      {/* Text Hierarchy */}
      <div className="flex flex-col items-center gap-1">
        {eyebrow && (
          <span className="font-ui text-xs font-semibold tracking-[0.18em] uppercase text-brass mb-1">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-sm md:text-base font-semibold tracking-[0.2em] uppercase text-charcoal dark:text-paper max-w-2xl leading-relaxed">
          {title}
        </h2>
      </div>

      {/* Bottom Double Hairline Rule */}
      <div className="w-full flex flex-col gap-[4px] mt-6">
        <div className="h-[2px] bg-hairline dark:bg-hairline-dark w-full transition-all duration-700 ease-out" />
        <div className="h-[1px] bg-hairline dark:bg-hairline-dark w-full transition-all duration-700 ease-out" />
      </div>
    </div>
  );
};
