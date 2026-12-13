import Link from "next/link";
import { deleteProject } from "./actions";
import { getProjects } from "@/lib/content";

export default async function AdminProjectsPage() {
  const projects = await getProjects(true);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Admin</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950">Portfolio projects</h1>
        </div>
        <Link href="/admin/portfolio/create" className="button-primary">Add project</Link>
      </div>
      <div className="mt-8 space-y-4">
        {projects.map((project) => (
          <article key={project.id} className="card-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div className="min-w-0">
              <h2 className="font-semibold text-slate-950">{project.title}</h2>
              <p className="mt-1 text-sm text-slate-600">
                {project.category} · {project.isPublished ? "Published" : "Hidden"} · Order {project.sortOrder}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href={`/admin/portfolio/update/${project.id}`} className="button-secondary">Edit</Link>
              <form action={deleteProject.bind(null, project.id)}>
                <button type="submit" className="rounded-full border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50">
                  Delete
                </button>
              </form>
            </div>
          </article>
        ))}
        {projects.length === 0 && (
          <div className="card-surface rounded-2xl p-8 text-slate-600">No projects yet. Add your first project.</div>
        )}
      </div>
    </section>
  );
}
