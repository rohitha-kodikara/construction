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
      "group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-100 border-2 border-yellow-400",
      className
    )}>
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-ink-950 text-white rounded">
          {type}
        </span>
      </div>

      {/* Fixed-height text block, pinned to bottom, content centered inside */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center min-h-[128px] flex flex-col justify-center">
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-2 leading-tight min-h-[3.25rem] flex items-center justify-center">
            {title}
          </h3>
          <p className="text-brand-200 text-xs font-medium mb-1">{service}</p>
          <p className="text-ink-200 text-xs line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
