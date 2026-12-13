"use client";

import type { JSONContent } from "@tiptap/core";
import Image from "next/image";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import ImageExtension from "@tiptap/extension-image";
import LinkExtension from "@tiptap/extension-link";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState, type ChangeEvent } from "react";
import { uploadPresigned } from "@vercel/blob/client";
import { lowlight } from "lowlight";
import blogContent from "@/lib/blog-content.cjs";

const { parseBlogDocument } = blogContent;
const uploadExtensions: Record<string, string> = {
  "image/avif": "avif",
  "image/gif": "gif",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const maximumImageSize = 10 * 1024 * 1024;

const codeLanguages = [
  { value: "plaintext", label: "Plain text" },
  { value: "bash", label: "Bash" },
  { value: "css", label: "CSS" },
  { value: "javascript", label: "JavaScript" },
  { value: "json", label: "JSON" },
  { value: "python", label: "Python" },
  { value: "typescript", label: "TypeScript" },
  { value: "xml", label: "HTML / XML" },
];

function getInitialDocument(value: string): JSONContent {
  const parsed = parseBlogDocument(value);
  if (parsed) {
    return JSON.parse(value) as JSONContent;
  }

  const paragraphs = value.split(/\n{2,}/).filter(Boolean);
  return {
    type: "doc",
    content: paragraphs.length > 0
      ? paragraphs.map((paragraph) => ({
          type: "paragraph",
          content: paragraph.split("\n").flatMap((line, index) => [
            ...(index > 0 ? [{ type: "hardBreak" }] : []),
            ...(line ? [{ type: "text", text: line }] : []),
          ]),
        }))
      : [{ type: "paragraph" }],
  };
}

function isAllowedLink(value: string): boolean {
  if (value.startsWith("#") || (value.startsWith("/") && !value.startsWith("//"))) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" || url.protocol === "mailto:";
  } catch {
    return false;
  }
}

function getImageLabel(src: string): string {
  if (src.startsWith("/img/")) {
    return src.slice("/img/".length);
  }

  try {
    return decodeURIComponent(new URL(src).pathname.split("/").pop() || "Uploaded image");
  } catch {
    return "Uploaded image";
  }
}

interface ToolbarButtonProps {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

function ToolbarButton({ label, active = false, disabled = false, onClick }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "bg-slate-950 text-white" : "bg-white text-slate-700 hover:bg-stone-100"
      }`}
    >
      {label}
    </button>
  );
}

export default function BlogRichTextEditor({
  initialValue,
  imageAssets,
}: {
  initialValue: string;
  imageAssets: string[];
}) {
  const [body, setBody] = useState(() => JSON.stringify(getInitialDocument(initialValue)));
  const [linkError, setLinkError] = useState("");
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [imageAlt, setImageAlt] = useState("");
  const [uploadedImageAssets, setUploadedImageAssets] = useState<string[]>([]);
  const [imageUploadError, setImageUploadError] = useState("");
  const [imageUploadProgress, setImageUploadProgress] = useState<number | null>(null);
  const [codeLanguage, setCodeLanguage] = useState("plaintext");
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, codeBlock: false }),
      CodeBlockLowlight.configure({ lowlight }),
      ImageExtension.configure({ allowBase64: false, inline: false }),
      LinkExtension.configure({ openOnClick: false }),
    ],
    content: JSON.parse(body) as JSONContent,
    editorProps: {
      attributes: {
        id: "blog-body-editor",
        "aria-label": "Article content",
        "aria-multiline": "true",
        class: "blog-editor-prosemirror",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      setBody(JSON.stringify(currentEditor.getJSON()));
    },
    onSelectionUpdate: ({ editor: currentEditor }) => {
      const currentLanguage = currentEditor.getAttributes("codeBlock").language || "plaintext";
      setCodeLanguage((previous) => previous === currentLanguage ? previous : currentLanguage);
    },
  });

  function addLink() {
    if (!editor) {
      return;
    }

    const currentHref = editor.getAttributes("link").href;
    const value = window.prompt("Enter a link URL (https://, http://, mailto:, /path, or #anchor).", currentHref || "");
    if (value === null || !value.trim()) {
      return;
    }

    const href = value.trim();
    if (!isAllowedLink(href)) {
      setLinkError("Use an http(s), mailto, site-relative, or anchor link.");
      return;
    }

    setLinkError("");
    editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
  }

  function chooseCodeLanguage(language: string) {
    setCodeLanguage(language);
    if (editor?.isActive("codeBlock")) {
      editor.chain().focus().updateAttributes("codeBlock", { language }).run();
    }
  }

  function insertImage(src: string) {
    if (!editor) {
      return;
    }
    const fileName = decodeURIComponent(src.split("/").pop() || "Image")
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ");
    editor.chain().focus().setImage({ src, alt: imageAlt.trim() || fileName }).run();
    setImageAlt("");
    setShowImagePicker(false);
  }

  async function uploadImage(file: File) {
    const extension = uploadExtensions[file.type];
    if (!extension) {
      setImageUploadError("Choose an AVIF, GIF, JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size === 0 || file.size > maximumImageSize) {
      setImageUploadError("Images must be 10 MB or smaller.");
      return;
    }
    if (!editor) {
      return;
    }

    setImageUploadError("");
    setImageUploadProgress(0);
    try {
      const pathname = `blog-images/${crypto.randomUUID()}.${extension}`;
      const blob = await uploadPresigned(pathname, file, {
        access: "public",
        handleUploadUrl: "/admin/blog/image-upload",
        contentType: file.type,
        onUploadProgress: ({ percentage }) => setImageUploadProgress(percentage),
      });
      setUploadedImageAssets((assets) => [blob.url, ...assets]);
      const alt = imageAlt.trim() || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") || "Article image";
      editor.chain().focus().setImage({ src: blob.url, alt }).run();
      setImageAlt("");
      setShowImagePicker(false);
    } catch {
      setImageUploadError("Image upload failed. Check the Vercel Blob connection and try again.");
    } finally {
      setImageUploadProgress(null);
    }
  }

  function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (file) {
      void uploadImage(file);
    }
  }

  const disabled = !editor;
  const availableImageAssets = [...uploadedImageAssets, ...imageAssets];

  return (
    <div>
      <div role="toolbar" aria-label="Article formatting" className="mb-2 flex flex-wrap gap-2 rounded-xl border border-stone-900/10 bg-stone-50 p-2">
        <ToolbarButton label="Bold" active={editor?.isActive("bold")} disabled={disabled} onClick={() => editor?.chain().focus().toggleBold().run()} />
        <ToolbarButton label="Italic" active={editor?.isActive("italic")} disabled={disabled} onClick={() => editor?.chain().focus().toggleItalic().run()} />
        <ToolbarButton label="Strike" active={editor?.isActive("strike")} disabled={disabled} onClick={() => editor?.chain().focus().toggleStrike().run()} />
        <ToolbarButton label="H2" active={editor?.isActive("heading", { level: 2 })} disabled={disabled} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} />
        <ToolbarButton label="H3" active={editor?.isActive("heading", { level: 3 })} disabled={disabled} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} />
        <ToolbarButton label="Bulleted list" active={editor?.isActive("bulletList")} disabled={disabled} onClick={() => editor?.chain().focus().toggleBulletList().run()} />
        <ToolbarButton label="Numbered list" active={editor?.isActive("orderedList")} disabled={disabled} onClick={() => editor?.chain().focus().toggleOrderedList().run()} />
        <ToolbarButton label="Quote" active={editor?.isActive("blockquote")} disabled={disabled} onClick={() => editor?.chain().focus().toggleBlockquote().run()} />
        <ToolbarButton label="Code block" active={editor?.isActive("codeBlock")} disabled={disabled} onClick={() => editor?.chain().focus().toggleCodeBlock({ language: codeLanguage }).run()} />
        <label className="sr-only" htmlFor="blog-code-language">Code language</label>
        <select
          id="blog-code-language"
          aria-label="Code language"
          value={codeLanguage}
          disabled={disabled}
          onChange={(event) => chooseCodeLanguage(event.currentTarget.value)}
          className="rounded-lg border border-stone-900/10 bg-white px-3 py-2 text-sm text-slate-700 disabled:opacity-40"
        >
          {codeLanguages.map((language) => (
            <option key={language.value} value={language.value}>{language.label}</option>
          ))}
        </select>
        <ToolbarButton label="Add link" active={editor?.isActive("link")} disabled={disabled} onClick={addLink} />
        <ToolbarButton label="Remove link" disabled={!editor || !editor.isActive("link")} onClick={() => editor?.chain().focus().unsetLink().run()} />
        <ToolbarButton
          label="Insert image"
          active={showImagePicker}
          disabled={disabled}
          onClick={() => setShowImagePicker((current) => !current)}
        />
        <ToolbarButton label="Undo" disabled={!editor || !editor.can().undo()} onClick={() => editor?.chain().focus().undo().run()} />
        <ToolbarButton label="Redo" disabled={!editor || !editor.can().redo()} onClick={() => editor?.chain().focus().redo().run()} />
      </div>
      {showImagePicker && (
        <div role="dialog" aria-label="Choose or upload an image" className="mb-3 rounded-xl border border-stone-900/10 bg-white p-4">
          <label htmlFor="blog-image-alt" className="mb-2 block text-sm font-medium text-slate-700">Image description</label>
          <input
            id="blog-image-alt"
            value={imageAlt}
            onChange={(event) => setImageAlt(event.currentTarget.value)}
            maxLength={240}
            placeholder="Describe the image for readers"
            className="mb-4 w-full rounded-lg border border-stone-900/10 px-3 py-2 text-sm sm:max-w-md"
          />
          <div className="mb-4">
            <p className="mb-2 text-xs text-slate-500">
              Uploaded images are public, even while the article is a draft.
            </p>
            <label
              htmlFor="blog-image-upload"
              className={`inline-flex cursor-pointer items-center rounded-lg border border-stone-900/15 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-50 ${
                imageUploadProgress !== null ? "pointer-events-none opacity-50" : ""
              }`}
            >
              {imageUploadProgress === null ? "Upload an image" : `Uploading ${imageUploadProgress}%`}
            </label>
            <input
              id="blog-image-upload"
              type="file"
              accept="image/avif,image/gif,image/jpeg,image/png,image/webp"
              disabled={imageUploadProgress !== null}
              onChange={handleImageUpload}
              className="sr-only"
            />
            {imageUploadProgress !== null && (
              <p className="mt-2 text-sm text-slate-600" role="status">Uploading image… {imageUploadProgress}%</p>
            )}
            {imageUploadError && (
              <p className="mt-2 text-sm text-rose-700" role="alert">{imageUploadError}</p>
            )}
          </div>
          <div className="grid max-h-80 grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
            {availableImageAssets.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => insertImage(src)}
                className="overflow-hidden rounded-lg border border-stone-900/10 text-left transition hover:border-slate-500"
                aria-label={`Insert image ${getImageLabel(src)}`}
              >
                <span className="relative block aspect-video bg-stone-100">
                  <Image src={src} alt="" fill sizes="160px" className="object-cover" />
                </span>
                <span className="block truncate px-2 py-1.5 text-xs text-slate-600">{getImageLabel(src)}</span>
              </button>
            ))}
          </div>
          {availableImageAssets.length === 0 && (
            <p className="text-sm text-slate-500">No images yet. Upload one to add it to this article.</p>
          )}
        </div>
      )}
      <div className="blog-editor-surface rounded-xl border border-stone-900/15 bg-white px-4 py-3">
        <EditorContent editor={editor} />
      </div>
      {linkError && <p className="mt-2 text-sm text-rose-700" role="alert">{linkError}</p>}
      <input type="hidden" name="body" value={body} />
    </div>
  );
}
