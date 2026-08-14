"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const AboutMe = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <motion.div
        className="section-wrap"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="mb-12 flex flex-col gap-4 lg:mb-14">
          <motion.p variants={itemVariants} className="section-label">
            About me
          </motion.p>
          <motion.h2 variants={itemVariants} className="max-w-3xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Engineering practical products with a bias toward clarity, maintainability, and steady delivery.
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div variants={itemVariants} className="relative">
            <motion.div
              className="card-surface relative overflow-hidden rounded-[2rem] p-3"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            >
              <div className="relative h-[320px] w-full overflow-hidden rounded-[1.5rem] sm:h-[420px] lg:h-[500px]">
                <Image
                  src="/img/ivan.jpg"
                  alt="Odeke Ivan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  priority
                />
              </div>
            </motion.div>
            <motion.aside
              className="absolute -bottom-5 left-4 rounded-3xl border border-stone-900/10 bg-white/92 px-5 py-4 text-slate-900 shadow-[0_16px_32px_rgba(15,23,42,0.08)] sm:-bottom-8 sm:left-8"
              whileHover={{ y: -4 }}
            >
              <h3 className="text-lg font-semibold sm:text-xl">8+ Years Experience</h3>
              <p className="mt-1 text-sm text-slate-600">Applied software, AI systems, and production-facing web work.</p>
            </motion.aside>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6 lg:space-y-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { value: '8+', label: 'Years building' },
                { value: 'AI + IoT', label: 'Core practice' },
                { value: 'Remote', label: 'Collaboration style' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  className="card-surface rounded-3xl p-5"
                  whileHover={{ y: -4 }}
                >
                  <p className="text-lg font-semibold text-slate-950">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.label}</p>
                </motion.div>
              ))}
            </div>
            
            <p className="text-base leading-8 text-slate-700 sm:text-lg">
              I am Odeke Ivan, a computer scientist focused on AI, IoT, and digital product delivery. My work sits between technical implementation and practical business needs, with attention to performance, usability, and maintainable architecture.
            </p>
            
            <p className="text-base leading-8 text-slate-700 sm:text-lg">
              I prefer systems that feel straightforward rather than flashy: interfaces with clear hierarchy, codebases that teams can live with, and launches that do not create avoidable support debt.
            </p>
            
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/work-with-me"
                  className="button-primary"
                >
                  Work with me
                </Link>
              </motion.div>
              <motion.a
                href="/portfolio"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                className="button-secondary"
              >
                Explore projects
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutMe;