import React from 'react';
import { cn } from '@/lib/utils';

const Badge = ({ children, className, variant = 'default' }) => {
  const variants = {
    default: 'bg-ink-100 text-ink-800',
    outline: 'border border-ink-200 text-ink-600',
    brand: 'bg-brand-500 text-brand-950',
  };

  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset', variants[variant], className)}>
      {children}
    </span>
  );
};

export default Badge;
