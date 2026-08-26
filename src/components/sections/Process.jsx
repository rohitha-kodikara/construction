import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';

const steps = [
  { id: '01', title: 'Site Assessment', desc: 'Understand the property, project scope and cleaning requirements.' },
  { id: '02', title: 'Cleaning Plan', desc: 'Determine the required services, schedule and resources.' },
  { id: '03', title: 'Initial Cleanup', desc: 'Remove construction debris, dust and leftover materials.' },
  { id: '04', title: 'Detailed Cleaning', desc: 'Clean finished surfaces, windows, floors, fixtures and other areas.' },
  { id: '05', title: 'Final Inspection', desc: 'Perform quality checks and ensure the property meets the expected standard.' },
  { id: '06', title: 'Ready for Handover', desc: 'Leave the property clean, presentable and ready for occupancy.' },
];

const Process = () => {
  return (
    <section id="process" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/track.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          subtitle="Our Workflow"
          title="Our Proven Cleaning Process"
          align="center"
          light
        />

        <div className="relative">
          {/* Vertical Line for Desktop */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/50 -translate-x-1/2" />

          <div className="space-y-12 sm:space-y-0 px-4 sm:px-6">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Left side: text box + line (for even steps) */}
                  {isEven && (
                    <div className="hidden sm:flex w-1/2 items-center justify-end pr-6">
                      <div className={`text-right sm:w-4/5 md:max-w-sm bg-black/70 border border-orange-400 rounded-xl p-4 md:p-5 shrink-0 ${idx === 0 ? 'animate-float' : `animate-float-delay-${idx}`}`}>
                        <span className="text-brand-400 font-bold text-lg md:text-xl mb-2 block">{step.id}</span>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">{step.title}</h3>
                        <p className="text-sm md:text-base text-ink-300 leading-relaxed">{step.desc}</p>
                      </div>
                      <div className="h-0.5 bg-white/50 flex-1" />
                    </div>
                  )}

                  {/* Right side: line + text box (for odd steps) */}
                  {!isEven && (
                    <div className="hidden sm:flex w-1/2 items-center justify-start pl-6">
                      <div className="h-0.5 bg-white/50 flex-1" />
                      <div className={`text-left sm:w-4/5 md:max-w-sm bg-black/70 border border-orange-400 rounded-xl p-4 md:p-5 shrink-0 ${idx === 0 ? 'animate-float' : `animate-float-delay-${idx}`}`}>
                        <span className="text-brand-400 font-bold text-lg md:text-xl mb-2 block">{step.id}</span>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">{step.title}</h3>
                        <p className="text-sm md:text-base text-ink-300 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  )}

                  {/* Mobile content */}
                  <div className="sm:hidden w-full flex justify-center px-4">
                    <div className={`text-center max-w-sm bg-black/90 border border-orange-400 rounded-xl p-4 ${idx === 0 ? 'animate-float' : `animate-float-delay-${idx}`}`}>
                      <span className="text-brand-400 font-bold text-lg mb-2 block">{step.id}</span>
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-ink-300 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Step Node */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-600 border-4 border-ink-900 shadow-lg z-10 flex items-center justify-center hidden sm:flex">
                     <div className="w-2 h-2 bg-white rounded-full" />
                  </div>

                  {/* Spacer for desktop */}
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Process;
