import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import QuoteForm from '../forms/QuoteForm';

const QuoteSection = () => {
  return (
    <section id="quote" className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Get a Proposal"
          title="Ready to Get Your Site Professionally Cleaned?"
          align="center"
          light
        />
        
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-lg text-ink-200 max-w-2xl mx-auto">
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
