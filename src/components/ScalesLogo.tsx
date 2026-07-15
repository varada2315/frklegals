import React from 'react';

interface ScalesLogoProps {
  className?: string;
  size?: number;
}

export const ScalesLogo: React.FC<ScalesLogoProps> = ({ className = '', size = 48 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Central Pillar */}
      <path d="M24 8v32" />
      
      {/* Pillar Base Details */}
      <path d="M18 40h12" strokeWidth="2" />
      <path d="M21 37h6" />
      
      {/* Top Crossbeam */}
      <path d="M10 14h28" strokeWidth="2" />
      
      {/* Center cap indicator */}
      <path d="M24 14l-2-4h4l-2 4" fill="currentColor" />
      
      {/* Left Pan Suspension */}
      <path d="M10 14l-5 11" />
      <path d="M10 14l5 11" />
      {/* Left Pan */}
      <path d="M4 25h12" strokeWidth="1.5" />
      <path d="M4 25c0 3.5 12 3.5 12 0" />
      
      {/* Right Pan Suspension */}
      <path d="M38 14l-5 11" />
      <path d="M38 14l5 11" />
      {/* Right Pan */}
      <path d="M32 25h12" strokeWidth="1.5" />
      <path d="M32 25c0 3.5 12 3.5 12 0" />
    </svg>
  );
};
