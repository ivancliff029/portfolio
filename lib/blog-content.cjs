function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isMark(value) {
  return isRecord(value) &&
    typeof value.type === "string" &&
    (value.attrs === undefined || isRecord(value.attrs));
}

function isContentNode(value) {
  return isRecord(value) &&
    typeof value.type === "string" &&
    (value.text === undefined || typeof value.text === "string") &&
    (value.attrs === undefined || isRecord(value.attrs)) &&
    (value.marks === undefined || (Array.isArray(value.marks) && value.marks.every(isMark))) &&
    (value.content === undefined || (Array.isArray(value.content) && value.content.every(isContentNode)));
}

function parseBlogDocument(body) {
  try {
    const parsed = JSON.parse(body);
    if (isContentNode(parsed) && parsed.type === "doc" && Array.isArray(parsed.content)) {
      return parsed;
    }
  } catch {
    return null;
  }

  return null;
}

function collectText(node) {
  if (node.type === "text") {
    return node.text || "";
  }
  if (node.type === "hardBreak") {
    return "\n";
  }

  const content = (node.content || []).map(collectText).join("");
  return ["paragraph", "heading", "blockquote", "codeBlock", "listItem"].includes(node.type)
    ? `${content}\n`
    : content;
}

function containsUnavailableImage(node, availableImages) {
  if (node.type === "image" && !availableImages.includes(node.attrs?.src)) {
    return true;
  }
  return (node.content || []).some((child) => containsUnavailableImage(child, availableImages));
}

function getBlogPlainText(body) {
  const document = parseBlogDocument(body);
  return document ? collectText(document) : body;
}

function readField(fields, key) {
  const value = fields[key];
  return typeof value === "string" ? value.trim() : "";
}

function makeSlug(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function prepareBlogPost(fields, availableImages = []) {
  const title = readField(fields, "title");
  const slug = makeSlug(readField(fields, "slug") || title);
  const excerpt = readField(fields, "excerpt");
  const body = readField(fields, "body");
  const bodyText = getBlogPlainText(body).trim();
  const imagePath = readField(fields, "coverImageUrl");
  const coverImageUrl = imagePath || null;
  const status = readField(fields, "status");

  if (title.length < 2 || title.length > 120) {
    return { ok: false, error: "title" };
  }
  if (!slug || slug.length > 140) {
    return { ok: false, error: "slug" };
  }
  if (excerpt.length < 5 || excerpt.length > 320) {
    return { ok: false, error: "excerpt" };
  }
  if (bodyText.length < 20 || bodyText.length > 50000 || body.length > 200000) {
    return { ok: false, error: "body" };
  }
  const document = parseBlogDocument(body);
  if (document && containsUnavailableImage(document, availableImages)) {
    return { ok: false, error: "image" };
  }
  if (
    coverImageUrl !== null &&
    (!/^\/img\/[A-Za-z0-9._/-]+$/.test(coverImageUrl) || coverImageUrl.includes(".."))
  ) {
    return { ok: false, error: "coverImageUrl" };
  }
  if (status !== "draft" && status !== "published") {
    return { ok: false, error: "status" };
  }

  return {
    ok: true,
    post: { title, slug, excerpt, body, coverImageUrl, status },
  };
}

module.exports = { getBlogPlainText, parseBlogDocument, prepareBlogPost };
