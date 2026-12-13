import type { ProjectRecord } from "@/lib/content";

interface ProjectFormProps {
  action: (formData: FormData) => Promise<void>;
  project?: ProjectRecord;
  error?: string;
}

export default function ProjectForm({ action, project, error }: ProjectFormProps) {
  return (
    <form action={action} className="card-surface max-w-3xl space-y-5 rounded-3xl p-6 sm:p-8">
      {error === "slug" && (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          That project URL is already in use. Choose a different URL slug.
        </p>
      )}
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium">Title</label>
        <input id="title" name="title" required maxLength={120} defaultValue={project?.title} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="slug" className="mb-2 block text-sm font-medium">URL slug</label>
        <input id="slug" name="slug" maxLength={120} defaultValue={project?.slug} placeholder="Generated from title if blank" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">Description</label>
        <textarea id="description" name="description" required maxLength={2500} rows={5} defaultValue={project?.description} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="mb-2 block text-sm font-medium">Category</label>
          <input id="category" name="category" required maxLength={80} defaultValue={project?.category} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        </div>
        <div>
          <label htmlFor="tags" className="mb-2 block text-sm font-medium">Tags</label>
          <input id="tags" name="tags" defaultValue={project?.tags.join(", ")} placeholder="React, Web design" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        </div>
      </div>
      <div>
        <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium">Image path</label>
        <input id="imageUrl" name="imageUrl" required defaultValue={project?.imageUrl} placeholder="/img/project-image.jpg" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        <p className="mt-1 text-xs text-slate-500">Use an image already stored under public/img.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="githubUrl" className="mb-2 block text-sm font-medium">GitHub URL (optional)</label>
          <input id="githubUrl" name="githubUrl" type="url" defaultValue={project?.githubUrl ?? ""} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        </div>
        <div>
          <label htmlFor="deploymentUrl" className="mb-2 block text-sm font-medium">Live project URL (optional)</label>
          <input id="deploymentUrl" name="deploymentUrl" type="url" defaultValue={project?.deploymentUrl ?? ""} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        </div>
      </div>
      <div>
        <label htmlFor="sortOrder" className="mb-2 block text-sm font-medium">Display order</label>
        <input id="sortOrder" name="sortOrder" type="number" min={0} max={10000} defaultValue={project?.sortOrder ?? 0} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3 sm:max-w-40" />
      </div>
      <label className="flex items-center gap-3 text-sm font-medium">
        <input type="checkbox" name="isPublished" defaultChecked={project?.isPublished ?? true} className="h-4 w-4 rounded border-stone-400" />
        Show this project publicly
      </label>
      <button type="submit" className="button-primary">{project ? "Save project" : "Create project"}</button>
    </form>
  );
}
