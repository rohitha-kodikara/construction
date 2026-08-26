import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Loading from './components/ui/Loading';
import TrustBar from './components/sections/TrustBar';
import Services from './components/sections/Services';
import Process from './components/sections/Process';
import WhyChooseUs from './components/sections/WhyChooseUs';
import BeforeAfter from './components/sections/BeforeAfter';
import Projects from './components/sections/Projects';
import About from './components/sections/About';
import Industries from './components/sections/Industries';
import SafetyQuality from './components/sections/SafetyQuality';
import Testimonials from './components/sections/Testimonials';
import ServiceArea from './components/sections/ServiceArea';
import QuoteSection from './components/sections/QuoteSection';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';
import Contact from './components/sections/Contact';
import ScrollButtons from './components/ui/ScrollButtons';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-ink-50">
      {isLoading && <Loading onComplete={() => setIsLoading(false)} />}
      <Navbar />
      <Hero />
      <main className="relative z-10">
        <TrustBar />
        <Services />
        <Process />
        <WhyChooseUs />
        <BeforeAfter />
        <Projects />
        <About />
        <Industries />
        <SafetyQuality />
        <Testimonials />
        <ServiceArea />
        <QuoteSection />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <ScrollButtons />
    </div>
  );
}

export default App;
