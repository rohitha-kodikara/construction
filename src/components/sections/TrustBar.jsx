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
    <div className="relative bg-ink-900 py-8 border-b border-ink-800 overflow-hidden">
      {/* Dark gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px] -ml-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-600/10 rounded-full blur-[120px] -mr-48 -mb-48 pointer-events-none" />

      <Container>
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
