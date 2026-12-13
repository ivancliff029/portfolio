import Link from "next/link";
import ProjectForm from "@/components/admin/ProjectForm";
import { createProject } from "../actions";

interface CreateProjectPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function CreateProjectPage({ searchParams }: CreateProjectPageProps) {
  const { error } = await searchParams;

  return (
    <section>
      <Link href="/admin/portfolio" className="text-sm font-medium text-slate-600 underline underline-offset-4">Back to projects</Link>
      <h1 className="mb-6 mt-4 text-3xl font-semibold text-slate-950">Add a project</h1>
      <ProjectForm action={createProject} error={error} />
    </section>
  );
}
