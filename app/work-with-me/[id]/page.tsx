'use client'

import React from "react";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaGlobe, 
  FaGear, 
  FaChartLine 
} from "react-icons/fa6";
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
  technicalDetails: string[];
  deliverables: string[];
  processSummary: string[];
}

const serviceTiers: ServiceTier[] = [
  {
    id: "basic-digital-presence",
    name: "Basic Digital Presence",
    description: "Establish your online foundation",
    price: 1000000,
    icon: <FaGlobe className="h-10 w-10 text-blue-600" />,
    features: [
      "Professional Website Design",
      "Responsive Mobile Layout",
      "5 Pages of Content",
      "Basic SEO Setup",
      "1 Month Hosting Included"
    ],
    technicalDetails: [
      "Responsive design using modern web technologies",
      "Mobile-first approach",
      "Optimized page load speeds",
      "Cross-browser compatibility"
    ],
    deliverables: [
      "Fully functional website",
      "Source code repository",
      "1-hour training session",
      "30-day post-launch support"
    ],
    processSummary: [
      "Initial consultation and requirements gathering",
      "Design mockup and client approval",
      "Development and implementation",
      "Testing and quality assurance",
      "Launch and initial optimization"
    ]
  },
  {
    id: "growth-digital-strategy",
    name: "Growth Digital Strategy",
    description: "Comprehensive digital marketing package",
    price: 1000000,
    recurring: 200000,
    icon: <FaGear className="h-10 w-10 text-green-600" />,
    features: [
      "Website Design",
      "Monthly Website Maintenance",
      "SEO Optimization",
      "Monthly Performance Reports",
      "Content Updates",
      "Technical Support"
    ],
    technicalDetails: [
      "Continuous performance monitoring",
      "Security updates and patches",
      "Content management system integration",
      "Analytics and tracking setup"
    ],
    deliverables: [
      "Monthly performance dashboard",
      "Detailed SEO and traffic reports",
      "Website health check",
      "Quarterly strategy review"
    ],
    processSummary: [
      "Initial website audit",
      "Strategic planning session",
      "Monthly maintenance and optimization",
      "Ongoing performance tracking",
      "Quarterly improvement recommendations"
    ]
  },
  {
    id: "advanced-digital-marketing",
    name: "Advanced Digital Marketing",
    description: "Comprehensive digital marketing and content strategy",
    price: 500000,
    recurring: 300000,
    icon: <FaChartLine className="h-10 w-10 text-purple-600" />,
    features: [
      "Google Ads Management",
      "Monthly Blog Content Creation",
      "Advanced SEO Strategies",
      "Social Media Integration",
      "Quarterly Strategy Review",
      "Conversion Tracking"
    ],
    technicalDetails: [
      "Advanced keyword research",
      "Audience segmentation",
      "Conversion rate optimization",
      "Multi-channel marketing integration"
    ],
    deliverables: [
      "Monthly content calendar",
      "Comprehensive marketing report",
      "Ad performance dashboard",
      "SEO improvement recommendations"
    ],
    processSummary: [
      "Market and competitor analysis",
      "Strategy development",
      "Content creation and distribution",
      "Continuous performance optimization",
      "Quarterly strategic pivot recommendations"
    ]
  }
];

const ServicePage = ({ params }: { params: { id: string } }) => {
  const service = serviceTiers.find((item) => item.id === params.id) || null;

  if (!service) {
    return (
      <div className="site-shell min-h-screen">
        <Navbar />
        <div className="section-wrap py-24 text-center">
          <p className="text-2xl text-slate-600">Service not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="site-shell min-h-screen px-4 pb-10 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="section-wrap">
          <Link href="/work-with-me" className="section-label">Back to services</Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="card-surface rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-stone-100 p-4">{service.icon}</div>
                <div>
                  <p className="section-label">Service package</p>
                  <h1 className="mt-2 text-3xl font-semibold text-slate-950 sm:text-4xl">{service.name}</h1>
                </div>
              </div>

              <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">{service.description}</p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Pricing</h2>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">
                    {new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX' }).format(service.price)}
                  </p>
                  {service.recurring && (
                    <p className="mt-2 text-sm text-slate-600">
                      + {new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX' }).format(service.recurring)} monthly
                    </p>
                  )}
                </div>
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Included</h2>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600 sm:text-base">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-2 block h-1.5 w-1.5 rounded-full bg-slate-950" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <motion.aside
              className="card-surface rounded-[2rem] p-6 sm:p-8"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Process overview</h2>
              <ol className="mt-5 space-y-4">
                {service.processSummary.map((step, index) => (
                  <li key={step} className="rounded-3xl border border-stone-900/10 bg-white p-4 text-sm leading-7 text-slate-600 sm:text-base">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Step {index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </motion.aside>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="card-surface rounded-[2rem] p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-slate-950">Technical details</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
                {service.technicalDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <span className="mt-2 block h-1.5 w-1.5 rounded-full bg-slate-950" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-surface rounded-[2rem] p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-slate-950">Deliverables</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 block h-1.5 w-1.5 rounded-full bg-slate-950" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <ContactForm />
      <Footer />
    </>
  );
};

export default ServicePage;