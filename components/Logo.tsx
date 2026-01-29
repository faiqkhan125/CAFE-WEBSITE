
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'color';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12 w-auto", variant = 'color' }) => {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 400 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* The Arch/Dome shape from the reference */}
        <path
          d="M10 130 C 10 30, 150 10, 80 10 C 10 10, 150 30, 150 130"
          stroke="#009E4F"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          transform="translate(10, 10) scale(1.1)"
        />
        <path
          d="M170 130 C 170 30, 30 10, 100 10 C 170 10, 30 30, 30 130"
          stroke="#009E4F"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          transform="translate(10, 10) scale(1.1)"
        />

        {/* SR Text */}
        <text
          x="45"
          y="125"
          fill="#E31E24"
          style={{
            fontFamily: 'serif',
            fontSize: '90px',
            fontWeight: '900',
            fontStyle: 'italic',
          }}
        >
          S
        </text>
        <text
          x="95"
          y="125"
          fill="#009E4F"
          style={{
            fontFamily: 'serif',
            fontSize: '90px',
            fontWeight: '900',
            fontStyle: 'italic',
          }}
        >
          R
        </text>

        {/* Cafe Text */}
        <text
          x="190"
          y="120"
          fill={variant === 'light' ? '#FFFFFF' : variant === 'dark' ? '#000000' : '#FFFFFF'}
          style={{
            fontFamily: 'serif',
            fontSize: '85px',
            fontWeight: '500',
            fontStyle: 'italic',
          }}
        >
          Cafe
        </text>
      </svg>
    </div>
  );
};

export default Logo;
