import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Minimalist white sea-turtle and diving-mask emblem inspired by the Deep Dive brand reference.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-9 h-7' }) => (
  <svg
    viewBox="0 0 64 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Sea turtle front & rear flippers */}
    <path
      d="M15 15.5C9.5 11.5 5 11 4 13.5C3.2 15.6 7.5 19.5 12.5 21.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M49 15.5C54.5 11.5 59 11 60 13.5C60.8 15.6 56.5 19.5 51.5 21.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18 30.5C13.5 34.5 12.5 38.5 15 39.5C17.2 40.3 21.5 37 24 33.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M46 30.5C50.5 34.5 51.5 38.5 49 39.5C46.8 40.3 42.5 37 40 33.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Turtle head silhouette at top */}
    <path
      d="M27.5 9.5C27.5 6 29.5 4 32 4C34.5 4 36.5 6 36.5 9.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Diving mask / shell emblem centerpiece */}
    <path
      d="M16 18.5C16 13.2 21.5 10.5 32 10.5C42.5 10.5 48 13.2 48 18.5C48 25.2 43.2 33.5 32 33.5C20.8 33.5 16 25.2 16 18.5Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Dual-lens / nose-pocket diving mask inner contour */}
    <path
      d="M20.5 19.5C20.5 16.5 24 15 32 15C40 15 43.5 16.5 43.5 19.5C43.5 23.2 40.5 26 36.5 26C34.4 26 33.4 23.5 32 23.5C30.6 23.5 29.6 26 27.5 26C23.5 26 20.5 23.2 20.5 19.5Z"
      fill="currentColor"
    />
    {/* Subtle nose-bridge cutout */}
    <path
      d="M29.5 25.5L32 22.5L34.5 25.5"
      stroke="#020C1B"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
