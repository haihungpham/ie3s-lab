import React from 'react';

interface LogoMarkProps {
  className?: string;
}

/**
 * Standard IE3S Lab Logo Component
 * Points to the central public/ie3s-logo.svg file
 */
const LogoMark: React.FC<LogoMarkProps> = ({ className = "w-full h-full" }) => {
  return (
    <img 
      src="/ie3s-logo.svg" 
      alt="IE3S Lab Logo" 
      className={className}
      style={{ display: 'block', objectFit: 'contain' }}
    />
  );
};

export default LogoMark;
