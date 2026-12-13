'use client'
import React from "react";
import { motion } from 'framer-motion';
import { FaGlobe, FaGear, FaChartLine } from "react-icons/fa6";
import Link from 'next/link';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/contact/ContactForm";

interface ServiceTier {
  id: string;
  name: string;
  description: string;
  price: number;
  recurring?: number;
  icon: React.ReactNode;
  features: string[];
  mostPopular?: boolean;
}

const serviceTiers: ServiceTier[] = [
  {
    id: "basic-digital-presence",
    name: "Basic Digital Presence",
    description: "Establish your online foundation",
    price: 1200000,
    icon: <FaGlobe className="h-10 w-10 text-blue-600" />,
    features: [
      "Professional Website Design",
      "Responsive Mobile Layout",
      "5 Pages of Content",
      "Basic SEO Setup",
      "Annual Hosting Plan Included"
    ]
  },
  {
    id: "growth-digital-strategy",
    name: "Growth Digital Strategy",
    description: "Comprehensive digital marketing package",
    price: 1200000,
    recurring: 200000,
    mostPopular: true,
    icon: <FaGear className="h-10 w-10 text-green-600" />,
    features: [
      "Website Design",
      "Monthly Website Maintenance",
      "SEO Optimization",
      "Monthly Performance Reports",
      "Content Updates",
      "Technical Support"
    ]
  },
  {
    id: "advanced-digital-marketing",
    name: "Advanced Digital Marketing",
    description: "Comprehensive digital marketing and content strategy",
    price: 1500000,
    recurring: 300000,
    icon: <FaChartLine className="h-10 w-10 text-purple-600" />,
    features: [
      "Google Ads Management",
      "Monthly Blog Content Creation",
      "Advanced SEO Strategies",
      "Social Media Integration",
      "Quarterly Strategy Review",
      "Conversion Tracking"
    ]
  }
];

const ServicesPage: React.FC = () => {
  return (
    <div className="site-shell min-h-screen" id="top">
      <Navbar />
      <section className="px-4 pb-10 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="section-wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-label">Work with me</p>
            <h1 className="mt-4 section-title">Focused service packages for teams that need clarity, execution, and follow-through.</h1>
          </div>
          <p className="section-copy max-w-2xl">
            These offers are structured for small businesses, growing products, and teams that need direct technical help without unnecessary packaging.
          </p>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="section-wrap grid gap-6 lg:grid-cols-3">
          {serviceTiers.map((tier, index) => (
            <motion.article
              key={tier.id}
              className={`card-surface relative overflow-hidden rounded-[2rem] p-6 sm:p-8 ${
                tier.mostPopular ? 'border-slate-950/20 bg-white' : ''
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -6 }}
            >
              {tier.mostPopular && (
                <span className="mb-5 inline-flex rounded-full bg-slate-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                  Most requested
                </span>
              )}
              <div className="flex items-center gap-4 mb-5">
                <div className="rounded-2xl bg-stone-100 p-4">
                  {tier.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-slate-950">{tier.name}</h2>
                  <p className="mt-2 text-sm text-slate-600 sm:text-base">{tier.description}</p>
                </div>
              </div>

              <div className="mb-6 border-t border-stone-900/10 pt-6">
                <p className="text-3xl font-semibold text-slate-950">
                  {new Intl.NumberFormat('en-UG', { 
                    style: 'currency', 
                    currency: 'UGX' 
                  }).format(tier.price)}
                </p>
                {tier.recurring && (
                  <p className="mt-2 text-sm text-slate-600">
                    + {new Intl.NumberFormat('en-UG', { 
                      style: 'currency', 
                      currency: 'UGX' 
                    }).format(tier.recurring)} monthly
                  </p>
                )}
              </div>

              <ul className="mb-8 space-y-3">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3 text-sm leading-7 text-slate-600 sm:text-base">
                    <span className="mt-2 block h-1.5 w-1.5 rounded-full bg-slate-950" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/work-with-me/${tier.id}`}
                className="button-secondary"
              >
                View package details
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
};

export default ServicesPage;