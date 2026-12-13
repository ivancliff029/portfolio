import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import { lowlight, type Root } from "lowlight";
import blogContent from "@/lib/blog-content.cjs";
import type { BlogContentMark, BlogContentNode } from "@/lib/blog-content.cjs";

const { parseBlogDocument } = blogContent;
type HighlightNode = Root["children"][number];

function getNodeText(node: BlogContentNode): string {
  if (node.type === "text") {
    return node.text || "";
  }
  if (node.type === "hardBreak") {
    return "\n";
  }
  return (node.content || []).map(getNodeText).join("");
}

function renderHighlightNode(node: HighlightNode, key: string): ReactNode {
  if (node.type === "text") {
    return node.value;
  }
  return (
    <span key={key} className={node.properties.className.join(" ")}>
      {node.children.map((child, index) => renderHighlightNode(child, `${key}-${index}`))}
    </span>
  );
}

function renderCodeBlock(node: BlogContentNode, key: string): ReactNode {
  const code = getNodeText(node);
  const requestedLanguage = node.attrs?.language;
  const language =
    typeof requestedLanguage === "string" && lowlight.registered(requestedLanguage)
      ? requestedLanguage
      : null;
  const highlighted = language
    ? lowlight.highlight(language, code)
    : lowlight.highlightAuto(code);

  return (
    <pre key={key}>
      <code className={`hljs${language ? ` language-${language}` : ""}`}>
        {highlighted.children.map((child, index) => renderHighlightNode(child, `${key}-${index}`))}
      </code>
    </pre>
  );
}

function getSafeImageSrc(value: unknown): string | null {
  if (typeof value !== "string" || !value.startsWith("/img/")) {
    return null;
  }

  try {
    const decoded = decodeURIComponent(value);
    return decoded.includes("..") || !/^\/img\/[A-Za-z0-9._/ -]+$/.test(decoded)
      ? null
      : value;
  } catch {
    return null;
  }
}

function getSafeHref(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  if (value.startsWith("#") || (value.startsWith("/") && !value.startsWith("//"))) {
    return value;
  }

  try {
    const url = new URL(value);
    return ["https:", "http:", "mailto:"].includes(url.protocol) ? value : null;
  } catch {
    return null;
  }
}

function renderText(node: BlogContentNode, key: string): ReactNode {
  let content: ReactNode = node.text || "";

  const marks = node.marks || [];
  for (let index = 0; index < marks.length; index += 1) {
    const mark = marks[index];
    const markKey = `${key}-mark-${index}`;
    if (mark.type === "bold") {
      content = <strong key={markKey}>{content}</strong>;
    } else if (mark.type === "italic") {
      content = <em key={markKey}>{content}</em>;
    } else if (mark.type === "strike") {
      content = <s key={markKey}>{content}</s>;
    } else if (mark.type === "code") {
      content = <code key={markKey}>{content}</code>;
    } else if (mark.type === "link") {
      const href = getSafeHref(mark.attrs?.href);
      if (href) {
        const external = href.startsWith("http://") || href.startsWith("https://");
        content = (
          <a
            key={markKey}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            {content}
          </a>
        );
      }
    }
  }

  return content;
}

function renderNode(node: BlogContentNode, key: string): ReactNode {
  if (node.type === "text") {
    return renderText(node, key);
  }
  if (node.type === "hardBreak") {
    return <br key={key} />;
  }
  if (node.type === "horizontalRule") {
    return <hr key={key} />;
  }
  if (node.type === "image") {
    const src = getSafeImageSrc(node.attrs?.src);
    if (!src) {
      return null;
    }
    return (
      <figure key={key} className="relative my-8 aspect-video w-full overflow-hidden rounded-xl bg-stone-100">
        <Image
          src={src}
          alt={typeof node.attrs?.alt === "string" ? node.attrs.alt : ""}
          fill
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-contain"
        />
      </figure>
    );
  }
  if (node.type === "codeBlock") {
    return renderCodeBlock(node, key);
  }

  const children = (node.content || []).map((child, index) => renderNode(child, `${key}-${index}`));
  switch (node.type) {
    case "doc":
      return <Fragment key={key}>{children}</Fragment>;
    case "paragraph":
      return <p key={key}>{children}</p>;
    case "heading": {
      const level = Number(node.attrs?.level);
      if (level === 3) {
        return <h3 key={key}>{children}</h3>;
      }
      return <h2 key={key}>{children}</h2>;
    }
    case "bulletList":
      return <ul key={key}>{children}</ul>;
    case "orderedList":
      return <ol key={key}>{children}</ol>;
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    default:
      return <Fragment key={key}>{children}</Fragment>;
  }
}

export default function BlogContent({ body }: { body: string }) {
  const document = parseBlogDocument(body);
  if (document) {
    return <div className="blog-rich-content">{renderNode(document, "article")}</div>;
  }

  return (
    <div className="blog-rich-content">
      {body.split(/\n{2,}/).filter(Boolean).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line">{paragraph}</p>
      ))}
    </div>
  );
}
