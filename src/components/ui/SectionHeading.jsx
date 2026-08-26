import React from 'react';
import { cn } from '@/lib/utils';

const SectionHeading = ({ title, subtitle, align = 'left', light = false, className = "" }) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
  };

  return (
    <div className={cn(
      "mb-12 md:mb-16 flex flex-col",
      alignmentClasses[align],
      className
    )}>
      {subtitle && (
        <span className={cn(
          "font-semibold tracking-wider uppercase text-sm mb-3 px-4 py-1.5 bg-black/70 border border-yellow-400 rounded-xl inline-block w-fit",
          light ? 'text-brand-400' : 'text-brand-600',
          align === 'center' && 'mx-auto'
        )}>
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        "text-3xl md:text-4xl font-bold leading-tight",
        light ? 'text-white' : 'text-ink-900'
      )}>
        {title}
      </h2>
      {align === 'center' && (
        <div className="w-20 h-1.5 bg-brand-500 mt-4 rounded-full" />
      )}
    </div>
  );
};

export default SectionHeading;
