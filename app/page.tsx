"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactForm from '@/components/contact/ContactForm';
import AboutMe from '@/components/home/AboutMe';
import NewsletterSignup from '@/components/contact/Newsletter';
import AnimatedBackground from '@/components/home/AnimatedBackground';

const Home = () => {
  return (
    <div id="top" className="site-shell">
      <Navbar />
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <AnimatedBackground />
        <div className="section-wrap relative z-10">
          <div className="w-full">
            <motion.div
              className="max-w-4xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            >
              <motion.p
                className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-sm"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                Software engineer
              </motion.p>
              <motion.p
                className="mb-4 text-sm font-medium text-slate-500 sm:mb-5 sm:text-base"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
              >
                Based in Kampala
              </motion.p>
              <motion.h1
                className="max-w-3xl text-4xl font-semibold leading-[1.05] text-slate-950 sm:text-5xl md:text-6xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
              >
                I build websites and software that help businesses grow.
              </motion.h1>
              <motion.p
                className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
              >
                I create new websites and improve existing digital products.
              </motion.p>
              <motion.div
                className="mt-7 flex flex-col items-start gap-3 sm:flex-row"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/portfolio" className="button-primary min-w-[220px]">
                    View my work
                  </Link>
                </motion.div>
                <motion.a
                  href="#contact"
                  className="button-secondary min-w-[220px]"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact me
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      <AboutMe />
      <NewsletterSignup />
      <div id="contact">
        <ContactForm />
      </div>
      <Footer />
    </div>
  );
};

export default Home;