import React from 'react';
import { cn } from '@/lib/utils';

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} title - Service title.
 * @property {string} description - Service description.
 * @property {any} icon - Icon component.
 * @property {string} [image] - Image URL.
 * @property {string} [className] - Additional classes.
 * @returns {JSX.Element}
 */

const ServiceCard = ({ title, description, icon: Icon, image, className = "" }) => {
  return (
    <div className={cn(
      "group flex flex-col h-full bg-white/80 rounded-2xl border border-brand-500 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300",
      className
    )}>
      {image && (
        <div className="aspect-video w-full overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        </div>
      )}
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <Icon className="w-6 h-6 text-brand-600" />
        </div>
        
        <h3 className="text-xl font-bold text-ink-900 mb-2">{title}</h3>
        <p className="text-ink-600 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>
        
        <button className="text-brand-600 font-semibold text-sm text-left hover:underline">
          Learn More →
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
