"use client";

interface DeleteBlogPostFormProps {
  action: () => Promise<void>;
  title: string;
}

export default function DeleteBlogPostForm({ action, title }: DeleteBlogPostFormProps) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${title}"? This action cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <button type="submit" className="rounded-full border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50">
        Delete
      </button>
    </form>
  );
}
