import { useState } from 'react';

export const useQuoteForm = () => {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '',
    propertyType: '',
    propertySize: '',
    location: '',
    cleaningDate: '',
    services: [],
    details: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate success
    setStatus('success');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      projectType: '',
      propertyType: '',
      propertySize: '',
      location: '',
      cleaningDate: '',
      services: [],
      details: '',
    });
    setStatus('idle');
  };

  return { formData, handleChange, handleCheckboxChange, handleSubmit, status, resetForm };
};
