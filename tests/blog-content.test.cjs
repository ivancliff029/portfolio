const test = require("node:test");
const assert = require("node:assert/strict");
const { getBlogPlainText, parseBlogDocument, prepareBlogPost } = require("../lib/blog-content.cjs");

function validPostFields(overrides = {}) {
  return {
    title: "Editor test article",
    slug: "",
    excerpt: "A useful summary for this article.",
    body: JSON.stringify({
      type: "doc",
      content: [{
        type: "paragraph",
        content: [{ type: "text", text: "This article contains enough text to publish." }],
      }],
    }),
    coverImageUrl: "",
    status: "draft",
    ...overrides,
  };
}

test("extracts readable text from rich blog documents", () => {
  const body = JSON.stringify({
    type: "doc",
    content: [
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: "A useful heading" }],
      },
      {
        type: "paragraph",
        content: [
          { type: "text", text: "Formatted " },
          { type: "text", text: "article text", marks: [{ type: "bold" }] },
        ],
      },
      {
        type: "bulletList",
        content: [{
          type: "listItem",
          content: [{ type: "paragraph", content: [{ type: "text", text: "List item" }] }],
        }],
      },
    ],
  });

  assert.match(getBlogPlainText(body), /A useful heading/);
  assert.match(getBlogPlainText(body), /Formatted article text/);
  assert.match(getBlogPlainText(body), /List item/);
});

test("keeps existing plain-text blog bodies readable and rejects invalid rich documents", () => {
  const legacyBody = "First paragraph.\n\nSecond paragraph.";

  assert.equal(getBlogPlainText(legacyBody), legacyBody);
  assert.equal(parseBlogDocument('{"type":"doc","content":[{"type":"text","text":3}]}'), null);
});

test("validates rich-text posts and reports the failing field", () => {
  const valid = prepareBlogPost(validPostFields());
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.post.slug, "editor-test-article");
  }

  const shortArticle = prepareBlogPost(validPostFields({
    body: JSON.stringify({ type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Too short." }] }] }),
  }));
  assert.deepEqual(shortArticle, { ok: false, error: "body" });

  const invalidImage = prepareBlogPost(validPostFields({ coverImageUrl: "https://example.test/cover.jpg" }));
  assert.deepEqual(invalidImage, { ok: false, error: "coverImageUrl" });
});

test("allows only image assets present in the site library", () => {
  const body = JSON.stringify({
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [{ type: "text", text: "Article text with enough words to validate." }],
      },
      {
        type: "image",
        attrs: { src: "/img/portfolio.jpg", alt: "Portfolio screenshot" },
      },
    ],
  });
  const fields = validPostFields({ body });

  assert.equal(prepareBlogPost(fields, ["/img/portfolio.jpg"]).ok, true);
  assert.deepEqual(prepareBlogPost(fields, []), { ok: false, error: "image" });
});
