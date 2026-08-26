import React from 'react';
import Container from '../ui/Container';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const TrustBar = () => {
  const items = [
    'Professional Team',
    'Reliable Service',
    'Construction Cleaning Specialists',
    'Fully Equipped',
    'Quality Focused',
    'Flexible Scheduling',
  ];

  return (
    <div className="relative py-8 border-b border-white/10 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />

      <Container className="relative z-10">
        <div className="relative flex flex-wrap justify-center lg:justify-between items-center gap-y-4 gap-x-8 transition-all duration-500">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-2 text-sm font-semibold text-white/80"
            >
              <CheckCircle2 className="w-4 h-4 text-white" />
              {item}
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default TrustBar;
