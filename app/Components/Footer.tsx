"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="border-t border-stone-900/10 bg-[rgba(255,255,255,0.66)] text-slate-900 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-slate-600">
          © {new Date().getFullYear()} All rights reserved. Odeke Ivan
        </p>
        <motion.a
          href="#top"
          className="rounded-full border border-stone-900/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-700 shadow-sm"
          whileHover={{ y: -3, backgroundColor: 'rgba(255,255,255,0.98)' }}
          whileTap={{ scale: 0.98 }}
        >
          Back to top
        </motion.a>
      </div>
    </motion.footer>
  );
};
export default Footer;
  
  