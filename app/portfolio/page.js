"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import HalfScreen from '../Components/HalfScreen';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      className="card-surface flex h-full flex-col overflow-hidden rounded-[1.75rem]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: -6 }}
    >
      <div className="relative h-56 w-full overflow-hidden border-b border-stone-900/10 bg-stone-100">
        <Image
          src={project.imageUrl}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
          alt={project.title}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-xl font-semibold text-slate-950">{project.title}</h3>
          <span className="rounded-full border border-stone-900/10 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            {project.category}
          </span>
        </div>

        <p className="mb-5 flex-grow text-sm leading-7 text-slate-600 sm:text-base">{project.description}</p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-slate-600">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-3">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-50"
              aria-label="View GitHub repository"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
          )}
          {project.deploymentLink && (
            <a
              href={project.deploymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
              aria-label="View live project"
            >
              <ExternalLink className="h-4 w-4" />
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const CategoryFilterButton = ({ category, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-slate-950 text-white' : 'bg-white text-slate-600 border border-stone-900/10 hover:bg-stone-50'
    }`}
  >
    {category}
  </button>
);

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const projects = [
    {
      id: "lei-engineering",
      imageUrl: "/img/lei.webp",
      title: "LEI Engineering and Survey",
      description: "Corporate website for an engineering firm with interactive maps and portfolio showcase.",
      category: "Wordpress",
      deploymentLink: "https://leiengineering.com",
      tags: ["Wordpress", "Custom Theme", "Interactive Maps"]
    },
    {
      id: "debt-tracker",
      imageUrl: "/img/banner.jpg",
      title: "Debt Tracker Application",
      description: "Python-based financial management tool to track and visualize debt progress with custom reporting.",
      githubLink: "https://github.com/ivancliff029/debt-tracker",
      category: "Python",
      tags: ["Python", "Data Visualization", "Financial Tool"]
    },
    {
      id: "agri-ecommerce",
      imageUrl: "/img/agri.jpeg",
      title: "E-commerce Webapp",
      description: "An ecommerce webapp to sell agricultural produce",
      githubLink: "https://github.com/ivancliff029/agri-ecommerce",
      category: "Java",
      tags: ["Java", "E-commerce", "CMS"]
    },
    {
      id: "journalx",
      imageUrl: "/img/journalx.png",
      title: "JournalX",
      description: "AI-powered journaling application with mood tracking and personalized insights.",
      githubLink: "https://github.com/ivancliff029/journalx",
      deploymentLink: "https://journalx.vercel.app",
      category: "NextJS",
      tags: ["NextJS", "AI Integration", "React", "TailwindCSS"]
    },
    {
      id: "climate-intelligence",
      imageUrl: "/img/cip.png",
      title: "Climate Intelligence",
      description: "Get personalised crops to grow based on your location,data insights usinig Artificial intelligence",
      deploymentLink: "https://allspacetechnologies.vercel.app/climate-control",
      category: "NextJS",
      tags: ["NextJS", "AI Integration", "Climate Intelligence", "Data Insights"]
    },
    {
      id: "engaato",
      imageUrl: "/img/engaato.png",
      title: "Engaato Online Sneaker Shop",
      description: "E-commerce platform specialized in exclusive sneaker offerings with secure payment processing.",
      deploymentLink: "https://engaato-online.vercel.app",
      githubLink: "https://github.com/ivancliff029/engaato-online",
      category: "NextJS",
      tags: ["E-commerce", "NextJS", "Payment Integration"]
    }, 
    {
      id: "koozali",
      imageUrl: "/img/koozali.png",
      title: "Koozali SME Server",
      description: "Official website for the Koozali SME Server project with documentation and community resources.",
      deploymentLink: "https://koozali.zartman.net/",
      category: "Wordpress",
      tags: ["Wordpress", "Documentation", "Community Portal"]
    },
    {
      id: "lajeni",
      imageUrl: "/img/lajeni.png",
      title: "Lajeni Cleaning Services",
      description: "Official site for Lajeni Cleaning Services Kampala",
      deploymentLink: "https://lajenicleaningservices.com/",
      category: "Wordpress",
      tags: ["Wordpress", "Cleaning Services", "Apparel"]
    },  
    {
      id: "biashara",
      imageUrl: "/img/biashara.png",
      title: "Biashara Solutions",
      description: "Business solutions platform offering digital services for small and medium enterprises.",
      deploymentLink: "https://biasharasolutions.com",
      category: "Wordpress",
      tags: ["Wordpress", "Business", "Digital Services"]
    }, 
  ];

  const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="site-shell min-h-screen">
      <Navbar />

      <HalfScreen 
        backgroundImage="/img/sysadmin.jpg" 
        heading="Selected work"
        subheading="A practical selection of web, AI, and systems work across business, research, and product contexts."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="section-wrap">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="section-label">Portfolio</p>
              <h2 className="mt-4 section-title">Recent projects with a bias toward useful outcomes.</h2>
            </div>
            <p className="section-copy max-w-2xl">
              The work ranges from business websites and ecommerce builds to applied AI and data-driven tools. Each project is selected for clarity of execution rather than volume.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <CategoryFilterButton
                key={category}
                category={category}
                isActive={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="card-surface rounded-[2rem] p-10 text-center">
              <p className="text-slate-600">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;