import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const features = [
  {
    title: 'Safe Working Practices',
    desc: 'We strictly adhere to industry-standard safety protocols and PPE requirements on every site.',
    icon: CheckCircle2,
  },
  {
    title: 'Professional Equipment',
    desc: 'Using only high-grade, specialized equipment designed for heavy-duty construction cleaning.',
    icon: CheckCircle2,
  },
  {
    title: 'Quality Inspections',
    desc: 'Rigorous multi-point inspections to ensure every corner meets our uncompromising standards.',
    icon: CheckCircle2,
  },
  {
    title: 'Surface Protection',
    desc: 'Expert handling of finished surfaces, from polished stone to delicate woodwork.',
    icon: CheckCircle2,
  },
];

const SafetyQuality = () => {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          subtitle="Safety & Quality"
          title="Our Commitment to Excellence"
          align="center"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6 p-8 rounded-3xl bg-ink-50 border border-ink-100"
            >
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-brand-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink-900 mb-2">{feature.title}</h3>
                <p className="text-ink-600 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SafetyQuality;
