async function applyMigrations(database, migrations) {
  await database.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY NOT NULL,
      applied_at INTEGER NOT NULL
    )
  `);

  const appliedVersions = [];
  for (const migration of migrations) {
    const alreadyApplied = await database.execute({
      sql: "SELECT version FROM schema_migrations WHERE version = ?",
      args: [migration.version],
    });

    if (alreadyApplied.rows.length > 0) {
      continue;
    }

    for (const statement of migration.sql.split(";").map((part) => part.trim()).filter(Boolean)) {
      await database.execute(statement);
    }
    await database.execute({
      sql: "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
      args: [migration.version, Date.now()],
    });
    appliedVersions.push(migration.version);
  }

  return appliedVersions;
}

module.exports = { applyMigrations };
