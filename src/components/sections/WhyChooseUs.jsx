import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const features = [
  {
    title: 'Construction-Focused Experience',
    desc: 'We understand the specific requirements of post-construction environments.',
  },
  {
    title: 'Attention to Detail',
    desc: 'We focus on the small details that make a completed project look finished.',
  },
  {
    title: 'Professional Equipment',
    desc: 'Use appropriate professional cleaning equipment and tools.',
  },
  {
    title: 'Reliable Scheduling',
    desc: 'Work around project timelines and handover deadlines.',
  },
  {
    title: 'Trained Team',
    desc: 'Professional staff focused on quality and safety.',
  },
  {
    title: 'Quality Inspection',
    desc: 'Final inspections ensure important areas are not overlooked.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Why Us"
          title="Why Choose Our Construction Cleaning Team?"
          align="center"
          light
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl border border-orange-400 p-6 flex gap-4 ${idx === 0 ? 'animate-float' : `animate-float-delay-${idx}`}`}
            >
              <div className="shrink-0">
                <CheckCircle2 className="w-6 h-6 text-brand-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2 text-white">{benefit.title}</h3>
                <p className="text-ink-300 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
