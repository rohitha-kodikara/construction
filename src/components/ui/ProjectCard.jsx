import React from 'react';
import { cn } from '@/lib/utils';

/**
 * @typedef {Object} ProjectCardProps
 * @property {string} title - Project title.
 * @property {string} type - Project type.
 * @property {string} service - Service provided.
 * @property {string} description - Project description.
 * @property {string} image - Image URL.
 * @property {string} [className] - Additional classes.
 * @returns {JSX.Element}
 */

const ProjectCard = ({ title, type, service, description, image, className = "" }) => {
  return (
    <div className={cn(
      "group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-100",
      className
    )}>
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      
      <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-brand-500 text-brand-950 rounded">
            {type}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-brand-200 text-xs font-medium mb-2">{service}</p>
        <p className="text-ink-200 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
