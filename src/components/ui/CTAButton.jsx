import React from 'react';
import { cn } from '@/lib/utils';

/**
 * @typedef {Object} CTAButtonProps
 * @property {'primary' | 'secondary' | 'outline' | 'ghost'} [variant='primary'] - Button style.
 * @property {'sm' | 'md' | 'lg'} [size='md'] - Button size.
 * @property {boolean} [isLoading] - Loading state.
 * @property {string} [className] - Additional classes.
 * @property {string} [href] - Link for anchor tag.
 * @property {function} [onClick] - Click handler.
 * @property {string} [type] - Button type.
 * @returns {JSX.Element}
 */

const CTAButton = ({
  children,
  className = "",
  variant = 'primary',
  size = 'md',
  isLoading = false,
  href,
  onClick,
  type = "button",
  ...props
}) => {
  const variants = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/20',
    secondary: 'bg-ink-900 text-white hover:bg-ink-800 shadow-lg shadow-ink-900/20',
    outline: 'border-2 border-brand-600 text-brand-600 hover:bg-brand-50',
    ghost: 'text-ink-600 hover:text-ink-900 hover:bg-ink-100',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-semibold',
  };

  const commonClasses = cn(
    'inline-flex items-center justify-center rounded-lg transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a href={href} className={commonClasses} {...props}>
        {isLoading ? <span className="animate-spin mr-2 inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> : null}
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={commonClasses}
      onClick={onClick}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? <span className="animate-spin mr-2 inline-block w-4 h-4 border-2 border-current/30 border-t-current rounded-full" /> : null}
      {children}
    </button>
  );
};

export default CTAButton;
