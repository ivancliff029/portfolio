"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import type { ProjectRecord } from "@/lib/content";

function ProjectCard({ project, index }: { project: ProjectRecord; index: number }) {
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
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-50" aria-label={`View ${project.title} source code`}>
              <Github className="h-4 w-4" />
              Code
            </a>
          )}
          {project.deploymentUrl && (
            <a href={project.deploymentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800" aria-label={`View ${project.title} live`}>
              <ExternalLink className="h-4 w-4" />
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectGallery({ projects }: { projects: ProjectRecord[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="section-wrap">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-label">Portfolio</p>
            <h2 className="mt-4 section-title">Recent projects with a bias toward useful outcomes.</h2>
          </div>
          <p className="section-copy max-w-2xl">
            The work ranges from business websites and ecommerce builds to data-driven tools. Each project is selected for clarity of execution rather than volume.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-3" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-slate-950 text-white"
                  : "border border-stone-900/10 bg-white text-slate-600 hover:bg-stone-50"
              }`}
            >
              {category}
            </button>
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
  );
}
