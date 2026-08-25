import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { faqItems } from '../../data/faq';

const FAQ = () => {
  return (
    <section id="faq" className="py-24 md:py-32 bg-ink-50">
      <Container>
        <SectionHeading
          subtitle="Common Questions"
          title="Frequently Asked Questions"
          align="center"
        />
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline text-ink-900">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-ink-600 leading-relaxed text-base">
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
