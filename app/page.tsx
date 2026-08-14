"use client";
import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import ContactForm from './Components/ContactForm';
import AboutMe from './Components/AboutMe';
import NewsletterSignup from './Components/Newsletter';
import AnimatedBackground from './Components/AnimatedBackground';

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  const heroY = useTransform(smoothProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.38]);
  const accentY = useTransform(smoothProgress, [0, 1], [0, 32]);

  return (
    <div id="top" className="site-shell">
      <Navbar />
      <section ref={heroRef} className="relative overflow-hidden border-b border-stone-900/10 px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <AnimatedBackground />
        <div className="section-wrap relative z-10 flex min-h-[calc(100vh-7rem)] items-center py-12 lg:py-16">
          <div className="grid w-full items-end gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] lg:gap-16">
            <motion.div
              className="max-w-3xl"
              style={{ y: heroY, opacity: heroOpacity }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            >
              <motion.div
                className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-stone-900/10 bg-white/72 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-600 shadow-sm backdrop-blur-md sm:mb-8 sm:px-5 sm:text-xs"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <span className="h-2 w-2 rounded-full bg-slate-900" />
                <span className="whitespace-normal sm:whitespace-nowrap">AI, IoT, and product engineering</span>
              </motion.div>
              <motion.p
                className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-slate-500 sm:mb-6 sm:text-sm sm:tracking-[0.42em]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
              >
                Based in Kampala, building for real-world use
              </motion.p>
              <motion.h1
                className="max-w-4xl text-4xl font-semibold leading-[1.02] text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
              >
                I design calm, useful software for teams that need it to work.
              </motion.h1>
              <motion.p
                className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg md:mt-7 md:text-xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
              >
                I help founders, research teams, and growing businesses turn ideas into stable digital products, from interface design to implementation and ongoing support.
              </motion.p>
              <motion.div
                className="mt-8 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row"
                style={{ y: accentY }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/portfolio" className="button-primary min-w-[220px]">
                    View My Portfolio
                  </Link>
                </motion.div>
                <motion.a
                  href="#contact"
                  className="button-secondary min-w-[220px]"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start a Conversation
                </motion.a>
              </motion.div>
              <motion.div
                className="mt-10 grid max-w-2xl gap-4 text-left text-sm text-slate-600 sm:mt-12 sm:grid-cols-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.6 }}
              >
                {[
                  ['8+', 'Years shipping products'],
                  ['Cross-domain', 'Web, AI, and embedded systems'],
                  ['Reliable', 'Performance-minded implementation'],
                ].map(([value, label]) => (
                  <div key={label} className="card-surface rounded-3xl p-4">
                    <p className="text-lg font-semibold text-slate-950">{value}</p>
                    <p className="mt-1 leading-6">{label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.aside
              className="card-surface rounded-[2rem] p-6 sm:p-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
            >
              <p className="section-label">Current focus</p>
              <h2 className="mt-4 text-2xl font-semibold leading-tight text-slate-950">Clear systems, careful interfaces, and delivery that respects the user.</h2>
              <div className="mt-8 space-y-5">
                {[
                  ['Product strategy', 'Scoping features, architecture, and delivery plans before engineering starts.'],
                  ['Implementation', 'Building production-ready web experiences and applied AI tools with maintainable code.'],
                  ['Support', 'Improving existing systems, simplifying UX, and stabilizing teams after launch.'],
                ].map(([title, copy]) => (
                  <div key={title} className="border-t border-stone-900/10 pt-5 first:border-t-0 first:pt-0">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{copy}</p>
                  </div>
                ))}
              </div>
            </motion.aside>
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