"use client";

import React, { useState, useEffect } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [onClose]);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
      } text-white font-medium`}
    >
      <div className="flex items-center">
        <span>{message}</span>
        <button 
          onClick={onClose} 
          className="ml-4 text-white hover:text-gray-200"
        >
          ✕
        </button>
      </div>
    </motion.div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const hideToast = () => {
    setToast(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/api/send-email', {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });

      if (response.data.success) {
        showToast('Message sent successfully!', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send email');
      }
    } catch (err) {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: <FaEnvelope />, text: 'odekeivancliff@gmail.com', href: 'mailto:odekeivancliff@gmail.com' },
    { icon: <FaPhone />, text: '+256766586689', href: 'tel:+256766586689' },
  ];

  const socialLinks = [
    { icon: <FaLinkedin size={24} />, url: 'https://www.linkedin.com/in/odeke-ivan-433914216/', label: 'LinkedIn' },
    { icon: <FaXTwitter size={24} />, url: 'https://x.com/ivancliff8', label: 'Twitter' },
    { icon: <FaGithub size={24} />, url: 'https://github.com/ivancliff029', label: 'GitHub' },
  ];

  const formFields = [
    { name: 'name', type: 'text', placeholder: 'Your Name', required: true },
    { name: 'email', type: 'email', placeholder: 'Your Email', required: true },
    { name: 'subject', type: 'text', placeholder: 'Subject', required: true },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={hideToast} 
          />
        )}
      </AnimatePresence>
      <motion.div 
        className="section-wrap"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="mb-10 max-w-2xl">
          <p className="section-label">Contact</p>
          <h2 className="mt-4 section-title">If you have a product, research, or implementation problem, send the brief.</h2>
          <p className="mt-4 section-copy">I work best when the problem is clearly stated, the constraints are visible, and the next step is practical.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="card-surface rounded-[2rem] p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Direct contact</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Share the project scope, timeline, and where you need support. I reply best to concise details and clear objectives.
              </p>
              <div className="mt-8 space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a 
                    key={index}
                    href={item.href}
                    className="flex items-center gap-3 rounded-2xl border border-stone-900/10 bg-white px-4 py-4 text-slate-700 transition duration-300"
                    whileHover={{ y: -2 }}
                  >
                    <div className="text-base text-slate-950">{item.icon}</div>
                    <span className="break-all text-sm sm:text-base">{item.text}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-stone-900/10 pt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Elsewhere</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((link, index) => (
                  <motion.a 
                    key={index}
                    href={link.url}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 bg-white text-slate-700 transition-all duration-300"
                    aria-label={link.label}
                    whileHover={{ y: -3 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="card-surface rounded-[2rem] p-6 sm:p-8 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-semibold text-slate-950 sm:text-3xl">Send a message</h3>
              <p className="mb-6 mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Include your context, current blockers, and what a successful outcome looks like.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                {formFields.map((field) => (
                  <motion.div key={field.name} className="relative" whileHover={{ y: -2 }}>
                    <motion.input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 shadow-sm transition duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  </motion.div>
                ))}
                <motion.div className="relative" whileHover={{ y: -2 }}>
                  <motion.textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900 shadow-sm transition duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-slate-200"
                    placeholder="Your Message"
                    rows={6}
                    required
                  />
                </motion.div>
                <div className="pt-2">
                  <motion.button
                    whileHover={{ y: -3, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 font-medium text-white transition duration-300 hover:bg-slate-800 disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : 'Send Message'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactForm;