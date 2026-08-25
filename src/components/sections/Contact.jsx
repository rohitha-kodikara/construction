import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <Container>
        <SectionHeading
          subtitle="Get in Touch"
          title="Contact Our Team"
          align="center"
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
              <h3 className="text-2xl font-bold text-ink-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand-600" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-500 uppercase font-bold tracking-wider">Phone</p>
                    <p className="text-lg font-semibold text-ink-900">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-brand-600" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-500 uppercase font-bold tracking-wider">Email</p>
                    <p className="text-lg font-semibold text-ink-900">info@constructclean.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand-600" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-500 uppercase font-bold tracking-wider">Address</p>
                    <p className="text-lg font-semibold text-ink-900">123 Construction Way, Industrial City, NY</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-brand-600" />
                  </div >
                  <div>
                    <p className="text-sm text-ink-500 uppercase font-bold tracking-wider">Business Hours</p>
                    <p className="text-lg font-semibold text-ink-900">Mon - Fri: 8:00 AM - 6:00 PM</p>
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
            className="bg-ink-50 p-8 md:p-12 rounded-[2rem] border border-ink-100"
          >
             <h3 className="text-2xl font-bold text-ink-900 mb-6">Send an Inquiry</h3>
             <p className="text-ink-600 mb-8">Have a question or need immediate assistance? Drop us a message.</p>
             <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all" />
                <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"></textarea>
                <button className="w-full bg-brand-600 text-white font-bold py-4 rounded-xl hover:bg-brand-700 transition-all">Send Message</button>
             </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
