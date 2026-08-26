import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

/**
 * @typedef {Object} BeforeAfterProps
 * @property {string} [className] - Additional classes.
 * @returns {JSX.Element}
 */

const BeforeAfter = ({ className = "" }) => {
  const [sliderPos, setSliderPos] = React.useState(50);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, position)));
  };

  return (
    <section className="relative py-24 md:py-32 bg-ink-950">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/track.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Transformation"
          title="See the Difference We Make"
          align="center"
          light
        />
        <div 
          className={`relative w-full max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-ew-resize ${className}`}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After Image */}
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200" 
            alt="After cleaning" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Before Image (clipped) */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=1200" 
              alt="Before cleaning" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Slider Line & Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center text-ink-900">
              <div className="flex gap-0.5">
                <span className="w-1 h-4 bg-ink-300 rounded-full" />
                <span className="w-1 h-4 bg-ink-300 rounded-full" />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute bottom-6 left-6 z-30 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
            Before
          </div >
          <div className="absolute bottom-6 right-6 z-30 bg-brand-600 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
            After
          </div >
        </div>
      </Container>
    </section>
  );
};

export default BeforeAfter;
