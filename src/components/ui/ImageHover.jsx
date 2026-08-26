import React from 'react';

/**
 * @typedef {Object} ImageHoverProps
 * @property {React.ReactNode} children - The children elements to be wrapped.
 * @property {string} [className] - Additional classes.
 * @returns {JSX.Element}
 */

const ImageHover = ({ children, className = "" }) => {
  return (
    <div className={`relative overflow-hidden group h-full ${className}`}>
      <div className="transition-transform duration-500 ease-out group-hover:scale-105 h-full">
        {children}
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]" />
      </div>
    </div>
  );
};

export default ImageHover;
