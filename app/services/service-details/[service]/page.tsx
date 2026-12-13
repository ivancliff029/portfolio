'use client'
import React from "react";
import Link from 'next/link';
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
      "Annual Hosting Plan Included"
    ],
    technicalDetails: [
      "Responsive design using modern web technologies",
      "Mobile-first approach",
      "Optimized page load speeds"
    ],
    processSummary: [
      "Initial consultation",
      "Design mockup",
      "Development",
      "Testing",
      "Launch"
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
      "Security updates",
      "Analytics tracking"
    ],
    processSummary: [
      "Website audit",
      "Strategic planning",
      "Monthly optimization",
      "Performance tracking",
      "Quarterly review"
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
    ],
    technicalDetails: [
      "Advanced keyword research",
      "Audience segmentation",
      "Multi-channel marketing"
    ],
    processSummary: [
      "Market analysis",
      "Strategy development",
      "Content creation",
      "Performance optimization",
      "Strategic recommendations"
    ]
  }
];

export default function ServiceDetailPage({ params }: { params: { service: string } }) {
  const selectedService = serviceTiers.find((tier) => tier.id === params.service);

  if (!selectedService) {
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
    <div className="site-shell min-h-screen" id="top">
      <Navbar />
      <main className="px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="section-wrap">
          <Link href="/work-with-me" className="section-label">Back to services</Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <section className="card-surface rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-stone-100 p-4">{selectedService.icon}</div>
                <div>
                  <p className="section-label">Service detail</p>
                  <h1 className="mt-2 text-3xl font-semibold text-slate-950 sm:text-4xl">{selectedService.name}</h1>
                </div>
              </div>

              <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">{selectedService.description}</p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Pricing</h2>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">
                    {new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX' }).format(selectedService.price)}
                  </p>
                  {selectedService.recurring && (
                    <p className="mt-2 text-sm text-slate-600">
                      + {new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX' }).format(selectedService.recurring)} monthly
                    </p>
                  )}
                </div>
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Key features</h2>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600 sm:text-base">
                    {selectedService.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-2 block h-1.5 w-1.5 rounded-full bg-slate-950" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="card-surface rounded-[2rem] p-6 sm:p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Process overview</h2>
              <ol className="mt-5 space-y-4">
                {selectedService.processSummary.map((step, index) => (
                  <li key={step} className="rounded-3xl border border-stone-900/10 bg-white p-4 text-sm leading-7 text-slate-600 sm:text-base">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Step {index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className="card-surface mt-8 rounded-[2rem] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-950">Technical details</h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
              {selectedService.technicalDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span className="mt-2 block h-1.5 w-1.5 rounded-full bg-slate-950" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <ContactForm />
      <Footer />
    </div>
  );
}