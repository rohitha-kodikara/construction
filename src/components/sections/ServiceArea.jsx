import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const ServiceArea = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <Container>
        <SectionHeading
          subtitle="Service Area"
          title="Where We Operate"
          align="center"
        />
        
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-50 text-brand-600 mb-8">
            <MapPin className="w-8 h-8" />
          </div>
          <p className="text-xl text-ink-600 leading-relaxed mb-12">
            We provide professional construction cleaning services across the metropolitan area and surrounding counties. 
            Whether it's a high-rise in the city center or a new residential development on the outskirts, we've got you covered.
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {['Metropolitan Area', 'North District', 'South County', 'West Region', 'East Valley', 'Central Hub', 'Coastal Zone', 'Mountain View'].map((area) => (
              <div key={area} className="py-3 px-4 rounded-xl bg-ink-50 text-ink-700 font-medium text-sm">
                {area}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServiceArea;
