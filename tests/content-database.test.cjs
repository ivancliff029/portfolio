const test = require("node:test");
const assert = require("node:assert/strict");
const { readFile, readdir } = require("node:fs/promises");
const path = require("node:path");
const { createClient } = require("@libsql/client");
const { applyMigrations } = require("../scripts/migration-core.cjs");
const { seedProjects } = require("../scripts/seed-projects-core.cjs");

test("content migrations, idempotent project import, blog publishing, and review moderation", async () => {
  const database = createClient({ url: "file::memory:" });

  try {
    const migrationsDirectory = path.join(__dirname, "..", "db", "migrations");
    const files = (await readdir(migrationsDirectory)).filter((file) => file.endsWith(".sql")).sort();
    const migrations = await Promise.all(files.map(async (file) => ({
      version: file.slice(0, -4),
      sql: await readFile(path.join(migrationsDirectory, file), "utf8"),
    })));

    assert.deepEqual(await applyMigrations(database, migrations), [
      "0001_admin_auth",
      "0002_portfolio_blog_reviews",
    ]);
    assert.deepEqual(await applyMigrations(database, migrations), []);

    const seedProjectsData = JSON.parse(
      await readFile(path.join(__dirname, "..", "db", "seeds", "projects.json"), "utf8"),
    );
    assert.equal(await seedProjects(database, seedProjectsData), 9);
    assert.equal(await seedProjects(database, seedProjectsData), 9);

    const projects = await database.execute(`
      SELECT projects.id, projects.is_published, project_categories.name AS category
      FROM projects
      JOIN project_categories ON project_categories.id = projects.category_id
      ORDER BY projects.sort_order
    `);
    assert.equal(projects.rows.length, 9);
    assert.equal(projects.rows[0].id, "lei-engineering");
    assert.equal(projects.rows[0].category, "Wordpress");
    assert.equal(Number(projects.rows[0].is_published), 1);

    const tags = await database.execute({
      sql: "SELECT name FROM project_tags WHERE project_id = ? ORDER BY sort_order",
      args: ["lei-engineering"],
    });
    assert.deepEqual(tags.rows.map((row) => row.name), ["Wordpress", "Custom Theme", "Interactive Maps"]);

    const now = Date.now();
    await database.execute({
      sql: `
        INSERT INTO blog_posts (id, slug, title, excerpt, body, status, published_at, created_at, updated_at)
        VALUES ('draft-post', 'draft-post', 'Draft', 'Draft excerpt', 'Long enough body for this test.', 'draft', NULL, ?, ?)
      `,
      args: [now, now],
    });
    await database.execute({
      sql: `
        INSERT INTO blog_posts (id, slug, title, excerpt, body, status, published_at, created_at, updated_at)
        VALUES ('published-post', 'published-post', 'Published', 'Published excerpt', 'Long enough published body.', 'published', ?, ?, ?)
      `,
      args: [now, now, now],
    });
    const publicPosts = await database.execute({
      sql: "SELECT slug FROM blog_posts WHERE status = 'published' AND published_at <= ?",
      args: [Date.now()],
    });
    assert.deepEqual(publicPosts.rows.map((row) => row.slug), ["published-post"]);

    await database.execute({
      sql: `
        INSERT INTO reviews (id, title, review_message, name, email, company_name, rating, status, created_at, updated_at)
        VALUES ('review-1', 'A review', 'A useful review from a client.', 'Client', 'client@example.test', 'Example Co', 5, 'pending', ?, ?)
      `,
      args: [now, now],
    });
    let publicReviews = await database.execute("SELECT id FROM reviews WHERE status = 'approved'");
    assert.equal(publicReviews.rows.length, 0);
    await database.execute({
      sql: "UPDATE reviews SET status = 'approved', updated_at = ? WHERE id = ?",
      args: [Date.now(), "review-1"],
    });
    publicReviews = await database.execute("SELECT id FROM reviews WHERE status = 'approved'");
    assert.deepEqual(publicReviews.rows.map((row) => row.id), ["review-1"]);
  } finally {
    database.close();
  }
});
