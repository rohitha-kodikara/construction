import React from 'react';
import { cn } from '@/lib/utils';

/**
 * @typedef {Object} ContainerProps
 * @property {React.ReactNode} children - The children elements to be wrapped.
 * @property {string} [className] - Optional additional CSS classes.
 * @returns {JSX.Element}
 */

const Container = ({ children, className = "" }) => {
  return (
    <div className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div >
  );
};

export default Container;
