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

const IndustryCard = ({ name, iconName }) => {
  const Icon = iconMap[iconName] || Home;
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-2xl border border-ink-100 shadow-sm flex flex-col items-center text-center gap-4"
    >
      <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center">
        <Icon className="w-6 h-6 text-brand-600" />
      </div>
      <h4 className="font-bold text-ink-900">{name}</h4>
    </motion.div>
  );
};

const Industries = () => {
  return (
    <section className="py-24 md:py-32 bg-ink-50">
      <Container>
        <SectionHeading
          subtitle="Who We Serve"
          title="Trusted by Industry Leaders"
          align="center"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry) => (
            <IndustryCard 
              key={industry.id} 
              name={industry.name} 
              iconName={industry.icon} 
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Industries;
