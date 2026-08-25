import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import CTAButton from '../ui/CTAButton';
import { motion } from 'framer-motion';

const FinalCTA = () => {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <Container>
        <div className="relative bg-ink-900 rounded-[3rem] p-8 md:p-20 overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-[120px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-600/10 rounded-full blur-[120px] -ml-48 -mb-48" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Let's Get Your Project Ready for Handover.
            </h2>
            <p className="text-ink-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Professional construction cleaning designed to leave your completed project clean, polished and ready for what's next.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <CTAButton href="#quote" size="lg" className="min-w-[200px]">
                Request a Quote
              </CTAButton>
              <CTAButton variant="outline" size="lg" className="min-w-[200px] text-white border-white hover:bg-white/10">
                Contact Us
              </CTAButton>
            </div >
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default FinalCTA;
