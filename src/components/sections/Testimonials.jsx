import React, { useState } from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import TestimonialCard from '../ui/TestimonialCard';
import { testimonials } from '@/data/testimonials';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Client Feedback"
          title="What Our Clients Say"
          align="center"
          light
        />
        <div className="relative px-16 md:px-24">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: direction * 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {getVisibleTestimonials().map((testimonial, idx) => (
                <TestimonialCard key={`${currentIndex}-${idx}`} {...testimonial} />
              ))}
            </motion.div>
          </div>
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ink-950/60 border border-white/20 flex items-center justify-center text-white hover:bg-ink-950/80 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ink-950/60 border border-white/20 flex items-center justify-center text-white hover:bg-ink-950/80 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                index === currentIndex ? 'bg-brand-400' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
