import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-ink-950 text-ink-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                ConstructClean
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink-400">
              Professional construction and post-construction cleaning services designed to leave your project ready for handover and occupancy.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300">
                <span className="sr-only">Facebook</span>
                <span className="text-xs">FB</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300">
                <span className="sr-only">Instagram</span>
                <span className="text-xs">IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300">
                <span className="sr-only">LinkedIn</span>
                <span className="text-xs">LI</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-ink-900 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300">
                <span className="sr-only">Twitter</span>
                <span className="text-xs">TW</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-brand-500 transition-colors"><a href="#">Home</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#services">Services</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#about">About</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#projects">Projects</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-bold mb-6">Our Services</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-brand-500 transition-colors"><a href="#">Rough Cleaning</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#">Final Cleaning</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#">Post-Renovation</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#">Commercial Cleaning</a></li>
              <li className="hover:text-brand-500 transition-colors"><a href="#">Residential Cleaning</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <span>info@constructclean.com</span>
              </li>
              <li className="flex items-start gap-3">
                <span>123 Construction Way, Industrial City, NY</span>
              </li>
            </ul>
            <div className="mt-8">
              <a href="#quote" className="inline-block w-full text-center bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-all">
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ink-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ink-500">
          <p>© {new Date().getFullYear()} ConstructClean. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-ink-300">Privacy Policy</a>
            <a href="#" className="hover:text-ink-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
