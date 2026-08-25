import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import TestimonialCard from '../ui/TestimonialCard';
import { testimonials } from '@/data/testimonials';

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-ink-50">
      <Container>
        <SectionHeading
          subtitle="Client Feedback"
          title="What Our Clients Say"
          align="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
