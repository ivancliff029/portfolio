function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function seedProjects(database, projects) {
  const now = Date.now();

  for (const [sortOrder, project] of projects.entries()) {
    const categoryId = slugify(project.category);
    await database.execute({
      sql: "INSERT INTO project_categories (id, name, created_at) VALUES (?, ?, ?) ON CONFLICT(id) DO NOTHING",
      args: [categoryId, project.category, now],
    });

    await database.execute({
      sql: `
        INSERT INTO projects (
          id, slug, title, description, category_id, image_url,
          github_url, deployment_url, sort_order, is_published, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
        ON CONFLICT(id) DO NOTHING
      `,
      args: [
        project.id,
        project.id,
        project.title,
        project.description,
        categoryId,
        project.imageUrl,
        project.githubUrl ?? null,
        project.deploymentUrl ?? null,
        sortOrder,
        now,
        now,
      ],
    });

    for (const [tagOrder, tag] of project.tags.entries()) {
      await database.execute({
        sql: "INSERT INTO project_tags (project_id, name, sort_order) VALUES (?, ?, ?) ON CONFLICT(project_id, name) DO NOTHING",
        args: [project.id, tag, tagOrder],
      });
    }
  }

  const result = await database.execute("SELECT COUNT(*) AS count FROM projects");
  return Number(result.rows[0].count);
}

module.exports = { seedProjects };
