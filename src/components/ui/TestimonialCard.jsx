import React from 'react';

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} name - Client name.
 * @property {string} role - Client role.
 * @property {string} content - Testimonial content.
 * @property {number} rating - Client rating.
 * @property {string} [className] - Additional classes.
 * @returns {JSX.Element}
 */

const TestimonialCard = ({ name, role, content, rating, className = "" }) => {
  return (
    <div className={`noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl border border-orange-400 p-8 ${className}`}>
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? "text-brand-400" : "text-ink-500"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.46c.969 0 1.664.695 1.123 1.664l-1.07 3.292a1 1 0 00-.95.69h-3.46c-.297 0-.588-.175-.77-4.167a1 1 0 00-.95-.69h-3.46a1 1 0 00-.95.69c-.182 2.991-.68 4.092-1.123 4.167l-1.07-3.292a1 1 0 00-.95-.69h-3.46c-.969 0 1.664-.695 1.123-1.664l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-ink-200 text-lg italic mb-8 leading-relaxed">
        "{content}"
      </p>
      <div>
        <h4 className="font-bold text-white">{name}</h4>
        <p className="text-ink-400 text-sm">{role}</p>
      </div >
    </div>
  );
};

export default TestimonialCard;
