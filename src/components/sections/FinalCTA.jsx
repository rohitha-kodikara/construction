import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import CTAButton from '../ui/CTAButton';
import { motion } from 'framer-motion';

const FinalCTA = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <div className="relative noise-bg bg-ink-950/60 backdrop-blur-sm rounded-3xl p-8 md:p-20 overflow-hidden text-center border border-white/10">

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
              <CTAButton href="#quote" size="lg" className="min-w-[140px] sm:min-w-[180px] py-2 sm:py-2.5 text-sm sm:text-base">
                Request a Quote
              </CTAButton>
              <CTAButton variant="outline" size="lg" className="min-w-[140px] sm:min-w-[180px] py-2 sm:py-2.5 text-sm sm:text-base text-white border-white hover:bg-white/10">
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
