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
            Software engineer
          </motion.p>
          <motion.h2 variants={itemVariants} className="max-w-3xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            I build reliable websites and digital products.
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <motion.div variants={itemVariants} className="mx-auto w-full max-w-md">
            <motion.div
              className="overflow-hidden rounded-[1.5rem]"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100">
                <Image
                  src="/img/ivan.jpg"
                  alt="Odeke Ivan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6 lg:space-y-8">
            <p className="text-base leading-8 text-slate-700 sm:text-lg">
              I am Odeke Ivan, a software engineer who helps teams turn practical ideas into reliable digital products. I focus on clear implementation, thoughtful user experiences, and maintainable systems.
            </p>

            <p className="text-base leading-8 text-slate-700 sm:text-lg">
              Based in Kampala and open to remote collaboration, I work with founders and growing businesses from early planning through delivery and ongoing improvement.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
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
                whileTap={{ scale: 0.98 }}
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