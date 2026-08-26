import React, { useState, useCallback } from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Toast from '../ui/Toast';

const Contact = () => {
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    e.target.reset();
  };

  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/track.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <Container className="relative z-10">
        <SectionHeading
          subtitle="Get in Touch"
          title="Contact Our Team"
          align="center"
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand-400" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-400 uppercase font-bold tracking-wider">Phone</p>
                    <p className="text-lg font-semibold text-white">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-brand-400" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-400 uppercase font-bold tracking-wider">Email</p>
                    <p className="text-lg font-semibold text-white">info@constructclean.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand-400" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-400 uppercase font-bold tracking-wider">Address</p>
                    <p className="text-lg font-semibold text-white">123 Construction Way, Industrial City, NY</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-brand-400" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-400 uppercase font-bold tracking-wider">Business Hours</p>
                    <p className="text-lg font-semibold text-white">Mon - Fri: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="noise-bg bg-ink-950/60 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10"
          >
             <Toast 
               message="Your message has been sent successfully!" 
               isVisible={showToast} 
               onClose={handleCloseToast} 
             />
             <h3 className="text-2xl font-bold text-white mb-6">Send an Inquiry</h3>
             <p className="text-ink-300 mb-8">Have a question or need immediate assistance? Drop us a message.</p>
             <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" required className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all" />
                <input type="email" placeholder="Your Email" required className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all" />
                <textarea placeholder="Your Message" rows={4} required className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"></textarea>
                <button type="submit" className="w-full bg-brand-600 text-white font-bold py-4 rounded-xl hover:bg-brand-700 transition-all cursor-pointer">Send Message</button>
             </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
