import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const ServiceArea = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Service Area"
          title="Where We Operate"
          align="center"
          light
        />
        
        <div className="max-w-5xl mx-auto">
          <div className="noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl p-8 border border-white/10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-500/20 text-brand-400 mb-8">
              <MapPin className="w-8 h-8" />
            </div>
            <p className="text-xl text-ink-200 leading-relaxed mb-12">
              We provide professional construction cleaning services across the metropolitan area and surrounding counties. 
              Whether it's a high-rise in the city center or a new residential development on the outskirts, we've got you covered.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {['Metropolitan Area', 'North District', 'South County', 'West Region', 'East Valley', 'Central Hub', 'Coastal Zone', 'Mountain View'].map((area) => (
                <div key={area} className="bg-ink-800/60 backdrop-blur-sm rounded-xl py-3 px-4 text-white font-medium text-sm">
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServiceArea;
