import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import ImageHover from '../ui/ImageHover';

const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/track.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <div className="text-center mb-12">
          <span className="text-brand-400 font-semibold tracking-wider uppercase text-sm px-4 py-1.5 bg-black/70 border border-yellow-400 rounded-xl inline-block w-fit mx-auto">Our Story</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-full animate-float"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl w-full h-full max-h-[300px] md:max-h-none">
              <ImageHover>
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800" 
                  alt="About our company" 
                  className="w-full h-full object-cover"
                />
              </ImageHover>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl p-8 border border-white/10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Specializing in the Final Step of Your Construction Journey.
              </h2>
              <p className="text-ink-200 text-lg leading-relaxed mb-6">
                At ConstructClean, we bridge the gap between a finished building and a lived-in space. We understand that the final cleaning is more than just a service—it's the critical moment that defines the quality of the entire project.
              </p>
              <p className="text-ink-200 text-lg leading-relaxed mb-8">
                Serving contractors, developers, and property managers, our team brings specialized knowledge and professional equipment to handle the unique challenges of post-construction environments.
              </p>
              <button className="text-brand-400 font-bold flex items-center gap-2 group cursor-pointer">
                Learn More About Us 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;
