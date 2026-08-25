import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import QuoteForm from '../forms/QuoteForm';

const QuoteSection = () => {
  return (
    <section id="quote" className="py-24 md:py-32 bg-brand-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none blueprint-grid" />
      
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Get a Proposal"
          title="Ready to Get Your Site Professionally Cleaned?"
          align="center"
        />
        
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-lg text-brand-50 max-w-2xl mx-auto">
            Tell us about your project and we'll help determine the right cleaning solution. 
            Our team will review your requirements and get back to you with a customized quote.
          </p>
        </div>

        <QuoteForm />
      </Container>
    </section>
  );
};

export default QuoteSection;
