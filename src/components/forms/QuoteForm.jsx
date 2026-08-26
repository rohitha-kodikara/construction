import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useQuoteForm } from '@/hooks/useQuoteForm';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Send, AlertCircle, Upload } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import CTAButton from '../ui/CTAButton';
import Toast from '../ui/Toast';

const servicesOptions = [
  'Initial Construction Cleaning',
  'Final Cleaning',
  'Post-Renovation Cleaning',
  'Window Cleaning',
  'Commercial Cleaning',
  'Residential Cleaning',
  'Other',
];

const projectTypes = [
  'Commercial',
  'Residential',
  'Industrial',
  'Retail',
  'Office',
];

const propertyTypes = [
  'New Build',
  'Renovated Space',
  'Apartment Building',
  'Single Family Home',
  'Other',
];

const QuoteForm = () => {
  const { formData, handleChange, handleCheckboxChange, handleSubmit, status, resetForm } = useQuoteForm();
  const fileInputRef = useRef(null);
  const nameInputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [showToast, setShowToast] = useState(false);

  const handleFormSubmit = async (e) => {
    await handleSubmit(e);
  };

  useEffect(() => {
    if (status === 'success') {
      setShowToast(true);
      resetForm();
      setSelectedFiles([]);
      nameInputRef.current?.focus();
    }
  }, [status, resetForm]);

  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);

  return (
    <div id="quote-form" className="max-w-4xl mx-auto noise-bg bg-ink-950/60 backdrop-blur-sm rounded-xl p-8 border border-white/10">
      <Toast 
        message="Your quote request has been submitted successfully!" 
        isVisible={showToast} 
        onClose={handleCloseToast} 
      />
      <form onSubmit={handleFormSubmit} className="space-y-12">
        {/* Contact Information */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center text-sm">1</span>
            Contact Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Full Name *</label>
              <input
                ref={nameInputRef}
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Company Name</label>
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="Acme Corp"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Email Address *</label>
              <input
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Phone Number *</label>
              <input
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>
        </div>

        {/* Project Information */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center text-sm">2</span>
            Project Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Project Type *</label>
              <select
                required
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              >
                <option value="">Select type</option>
                {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Property Type *</label>
              <select
                required
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              >
                <option value="">Select type</option>
                {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Approximate Size (sq ft)</label>
              <input
                name="propertySize"
                value={formData.propertySize}
                onChange={handleChange}
                type="number"
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="e.g. 2500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Project Location *</label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="City, State"
              />
            </div>
          </div>
        </div>

        {/* Services Required */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center text-sm">3</span>
            Services Required
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {servicesOptions.map((service) => (
              <label 
                key={service} 
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  formData.services.includes(service) 
                    ? 'bg-brand-500/20 border-brand-400 text-white' 
                    : 'bg-ink-800/60 border-white/10 text-ink-300 hover:border-brand-400'
                }`}
              >
                <input
                  type="checkbox"
                  className="hidden"
                  checked={formData.services.includes(service)}
                  onChange={() => handleCheckboxChange(service)}
                />
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                  formData.services.includes(service) ? 'bg-brand-500 border-brand-500' : 'bg-ink-700 border-ink-500'
                }`}>
                  {formData.services.includes(service) && <Check className="w-4 h-4 text-white" />}
                </div>
                <span className="text-sm font-medium">{service}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Additional Details */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Additional Details</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-white/10 text-white placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="Tell us more about your project requirements..."
              ></textarea>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-300">Upload Project Photos/Plans</label>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                multiple
                onChange={(e) => setSelectedFiles(Array.from(e.target.files))}
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-brand-400 transition-colors cursor-pointer h-[calc(100%-2rem)] flex flex-col items-center justify-center gap-3"
              >
                <Upload className="w-10 h-10 text-ink-400" />
                {selectedFiles.length > 0 ? (
                  <div className="text-ink-300 text-sm">
                    <span className="text-brand-400 font-bold">{selectedFiles.length} file(s) selected</span>
                    <p className="text-ink-400 mt-1">{selectedFiles.map(f => f.name).join(', ')}</p>
                  </div>
                ) : (
                  <div className="text-ink-400 text-sm">
                    Drag and drop files here or <span className="text-brand-400 font-bold">browse</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <CTAButton
            type="submit"
            isLoading={status === 'loading'}
            className="w-full py-4 md:py-3 text-lg"
          >
            {status === 'loading' ? 'Sending...' : 'Submit Quote Request'}
          </CTAButton>
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
