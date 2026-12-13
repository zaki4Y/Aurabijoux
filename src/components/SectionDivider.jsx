import React from 'react';

const SectionDivider = ({ variant = 'default' }) => {
  if (variant === 'gradient') {
    return (
      <div className="section-divider"></div>
    );
  }
  
  if (variant === 'decorative') {
    return (
      <div className="py-8 flex items-center justify-center">
        <div className="decorative-line"></div>
        <div className="mx-4 w-2 h-2 rounded-full bg-primary-500"></div>
        <div className="decorative-line"></div>
      </div>
    );
  }
  
  return (
    <div className="py-12 flex items-center justify-center">
      <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent"></div>
    </div>
  );
};

export default SectionDivider;

