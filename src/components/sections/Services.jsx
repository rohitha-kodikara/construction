import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ServiceCard from '../ui/ServiceCard';
import { services } from '@/data/services';

const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/track.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/65" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          subtitle="Expert Solutions"
          title="Professional Cleaning for Every Stage of Your Project"
          align="center"
          light
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
