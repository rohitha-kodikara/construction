import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { industries } from '@/data/industries';
import { HardHat, Building, Key, ClipboardList, Settings, Home } from 'lucide-react';

const iconMap = {
  HardHat,
  Building,
  Key,
  ClipboardList,
  Settings,
  Home,
};

const IndustryCard = ({ name, iconName, index }) => {
  const Icon = iconMap[iconName] || Home;
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl border border-white/10 p-6 flex flex-col items-center text-center gap-4 ${index === 0 ? 'animate-float' : `animate-float-delay-${index}`}`}
    >
      <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center">
        <Icon className="w-6 h-6 text-brand-400" />
      </div>
      <h4 className="font-bold text-white">{name}</h4>
    </motion.div>
  );
};

const Industries = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Who We Serve"
          title="Trusted by Industry Leaders"
          align="center"
          light
        />
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry, index) => (
            <IndustryCard 
              key={industry.id} 
              name={industry.name} 
              iconName={industry.icon}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Industries;
