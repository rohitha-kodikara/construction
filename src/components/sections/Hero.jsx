import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';
import CTAButton from '../ui/CTAButton';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center pt-20">

      {/* Hero Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-ink-950/60" />
      </div>

      {/* Hero Content */}
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left column — text + buttons, centered */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="inline-block px-3 py-1 mb-6 text-[10px] md:text-sm font-semibold tracking-wider text-brand-400 bg-brand-500/10 border border-brand-500/20 rounded-full uppercase">
                Professional Construction Cleaning Services
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
                From Construction Site to{' '}
                <span className="text-brand-500 whitespace-nowrap">Move-In Ready</span>
              </h1>

              <p className="text-lg md:text-xl text-ink-100/80 mb-10 leading-relaxed">
                We provide expert post-construction cleaning services
                for newly built and renovated properties, ensuring a
                spotless handover for contractors and owners.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  href="#quote"
                  className="min-w-[200px] px-6 py-3 text-sm md:px-6 md:py-2.5 md:text-base"
                >
                  Request a Free Quote
                </CTAButton>

                <CTAButton
                  variant="outline"
                  className="min-w-[200px] px-6 py-3 text-sm md:px-6 md:py-2.5 md:text-base text-white border-white hover:bg-white/10"
                >
                  Explore Our Services
                </CTAButton>
              </div>
            </motion.div>
          </div>

          {/* Right column — empty, shows video */}
          <div className="hidden lg:block" />
        </div>
      </Container>

    </section>
  );
};

export default Hero;
