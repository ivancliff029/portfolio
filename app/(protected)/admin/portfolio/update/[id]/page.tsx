import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProjectById } from "@/lib/content";
import { updateProject } from "../../actions";

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}

export default async function EditProjectPage({ params, searchParams }: EditProjectPageProps) {
  const [{ id }, { error }] = await Promise.all([params, searchParams]);
  const project = await getProjectById(id);
  if (!project) {
    notFound();
  }

  return (
    <section>
      <Link href="/admin/portfolio" className="text-sm font-medium text-slate-600 underline underline-offset-4">Back to projects</Link>
      <h1 className="mb-6 mt-4 text-3xl font-semibold text-slate-950">Edit project</h1>
      <ProjectForm action={updateProject.bind(null, project.id)} project={project} error={error} />
    </section>
  );
}
