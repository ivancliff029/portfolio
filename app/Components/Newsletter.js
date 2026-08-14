"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setIsError(true);
      setMessage('Enter an email address to subscribe.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    await new Promise((resolve) => setTimeout(resolve, 700));

    setIsError(false);
    setMessage('Thanks. You are on the list for updates and launch notes.');
    setEmail('');
    setIsLoading(false);
  };

  
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <motion.div 
        className="section-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="card-surface relative overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 lg:px-12"
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        >
          <div className="relative grid items-end gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="max-w-md">
              <p className="section-label">Newsletter</p>
          <motion.h2 
            className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Occasional notes on software, systems, and applied research.
          </motion.h2>
          <motion.p 
            className="mt-4 max-w-2xl text-slate-600 sm:text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            I send practical updates when there is something worth reading: selected project lessons, implementation notes, and occasional write-ups.
          </motion.p>
            </div>
          <motion.form 
            onSubmit={handleSubmit}
            className="rounded-[1.75rem] border border-stone-900/10 bg-white/72 p-5 shadow-sm sm:p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-grow">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="h-5 w-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                  </svg>
                </div>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  className="block w-full rounded-2xl border border-stone-900/10 bg-white p-4 pl-11 text-slate-900 shadow-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                  placeholder="Enter your email"
                  type="email"
                  id="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div>
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-2xl bg-slate-950 px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-slate-800 disabled:opacity-70 disabled:hover:bg-slate-950"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing
                    </span>
                  ) : "Subscribe"}
                </motion.button>
              </div>
            </div>
            
            <AnimatePresence>
              {message && (
                <motion.div 
                  className={`mt-4 text-sm ${isError ? 'text-red-500' : 'text-green-600'}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {message}
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="mt-4 text-center text-sm text-slate-500">
              No spam, no feed-filler.{' '}
              <a href="#" className="font-medium text-blue-600 hover:underline">
                Privacy details
              </a>
            </div>
          </motion.form>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default NewsletterSignup;