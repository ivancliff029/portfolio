const test = require("node:test");
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const path = require("node:path");
const { createClient } = require("@libsql/client");
const { recordLoginAttempt, clearEmailLoginAttempts } = require("../lib/auth/login-rate-limit-core.cjs");

test("migrations are repeatable and login attempts are rate limited", async () => {
  const database = createClient({ url: "file::memory:" });
  const secret = "test-only-rate-limit-secret-at-least-32-bytes";

  try {
    const migration = await readFile(
      path.join(__dirname, "..", "db", "migrations", "0001_admin_auth.sql"),
      "utf8",
    );
    const statements = migration.split(";").map((statement) => statement.trim()).filter(Boolean);

    for (const statement of statements) {
      await database.execute(statement);
      await database.execute(statement);
    }

    const now = Date.now();
    for (let attempt = 0; attempt < 5; attempt++) {
      assert.equal(await recordLoginAttempt(database, secret, "admin@example.test", "192.0.2.1", now), true);
    }
    assert.equal(await recordLoginAttempt(database, secret, "admin@example.test", "192.0.2.1", now), false);

    await clearEmailLoginAttempts(database, secret, "admin@example.test", "192.0.2.1");
    assert.equal(await recordLoginAttempt(database, secret, "admin@example.test", "192.0.2.1", now), true);

    for (let attempt = 0; attempt < 20; attempt++) {
      assert.equal(
        await recordLoginAttempt(database, secret, `user${attempt}@example.test`, "192.0.2.2", now),
        true,
      );
    }
    assert.equal(await recordLoginAttempt(database, secret, "last@example.test", "192.0.2.2", now), false);

    const tableResult = await database.execute(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('admin_users', 'admin_sessions', 'admin_login_attempts')",
    );
    assert.equal(tableResult.rows.length, 3);
  } finally {
    database.close();
  }
});
