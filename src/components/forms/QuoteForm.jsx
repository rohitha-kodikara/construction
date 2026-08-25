import React from 'react';
import { useQuoteForm } from '@/hooks/useQuoteForm';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Send, AlertCircle } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import CTAButton from '../ui/CTAButton';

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

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-16 bg-white rounded-3xl shadow-xl border border-brand-100"
      >
        <div className="w-20 h-20 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10" />
        </div>
        <h3 className="text-3xl font-bold text-ink-900 mb-4">Thank You!</h3>
        <p className="text-ink-600 text-lg mb-8">
          Your quote request has been received. We'll get back to you shortly.
        </p>
        <button 
          onClick={resetForm}
          className="text-brand-600 font-semibold hover:underline"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <div id="quote-form" className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Contact Information */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-ink-900 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-sm">1</span>
            Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Full Name *</label>
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Company Name</label>
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="Acme Corp"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Email Address *</label>
              <input
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Phone Number *</label>
              <input
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>
        </div>

        {/* Project Information */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-ink-900 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-sm">2</span>
            Project Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Project Type *</label>
              <select
                required
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white"
              >
                <option value="">Select type</option>
                {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Property Type *</label>
              <select
                required
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white"
              >
                <option value="">Select type</option>
                {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Approximate Size (sq ft)</label>
              <input
                name="propertySize"
                value={formData.propertySize}
                onChange={handleChange}
                type="number"
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="e.g. 2500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink-700">Project Location *</label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                placeholder="City, State"
              />
            </div>
          </div>
        </div>

        {/* Services Required */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-ink-900 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-sm">3</span>
            Services Required
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {servicesOptions.map((service) => (
              <label 
                key={service} 
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  formData.services.includes(service) 
                    ? 'bg-brand-50 border-brand-500 text-brand-900' 
                    : 'bg-white border-ink-200 text-ink-700 hover:border-brand-300'
                }`}
              >
                <input
                  type="checkbox"
                  className="hidden"
                  checked={formData.services.includes(service)}
                  onChange={() => handleCheckboxChange(service)}
                />
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                  formData.services.includes(service) ? 'bg-brand-500 border-brand-500' : 'bg-white border-ink-300'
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
          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink-700">Additional Details</label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              placeholder="Tell us more about your project requirements..."
            ></textarea>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink-700">Upload Project Photos/Plans (Simulated)</label>
            <div className="border-2 border-dashed border-ink-200 rounded-xl p-8 text-center hover:border-brand-500 transition-colors cursor-pointer">
              <div className="text-ink-400 text-sm">
                Drag and drop files here or <span className="text-brand-600 font-bold">browse</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <CTAButton
            type="submit"
            isLoading={status === 'loading'}
            className="w-full py-4 text-lg"
          >
            {status === 'loading' ? 'Sending...' : 'Submit Quote Request'}
          </CTAButton>
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
