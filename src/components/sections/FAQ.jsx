import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { faqItems } from '../../data/faq';

const FAQ = () => {
  return (
    <section id="faq" className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Common Questions"
          title="Frequently Asked Questions"
          align="center"
          light
        />
        
        <div className="max-w-3xl mx-auto noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-white/10 mb-4 last:mb-0 last:border-b-0">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline text-white">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-ink-300 leading-relaxed text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
