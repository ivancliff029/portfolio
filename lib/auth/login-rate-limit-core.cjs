const { createHmac } = require("node:crypto");

const WINDOW_MILLISECONDS = 15 * 60 * 1000;
const MAX_EMAIL_ATTEMPTS = 5;
const MAX_IP_ATTEMPTS = 20;

function createAttemptKey(secret, scope, value) {
  return createHmac("sha256", secret)
    .update(`${scope}:${value}`)
    .digest("hex");
}

async function recordLoginAttempt(database, secret, email, ipAddress, now = Date.now()) {
  const cutoff = now - WINDOW_MILLISECONDS;
  const emailKey = createAttemptKey(secret, "email", `${email}\0${ipAddress}`);
  const ipKey = createAttemptKey(secret, "ip", ipAddress);

  const result = await database.execute({
    sql: `
      WITH allowed AS (
        SELECT 1
        WHERE (
          SELECT COUNT(*) FROM admin_login_attempts
          WHERE attempt_key = ? AND attempted_at >= ?
        ) < ?
        AND (
          SELECT COUNT(*) FROM admin_login_attempts
          WHERE attempt_key = ? AND attempted_at >= ?
        ) < ?
      )
      INSERT INTO admin_login_attempts (attempt_key, attempted_at)
      SELECT ?, ? FROM allowed
      UNION ALL
      SELECT ?, ? FROM allowed
    `,
    args: [
      emailKey,
      cutoff,
      MAX_EMAIL_ATTEMPTS,
      ipKey,
      cutoff,
      MAX_IP_ATTEMPTS,
      emailKey,
      now,
      ipKey,
      now,
    ],
  });

  await database.execute({
    sql: "DELETE FROM admin_login_attempts WHERE attempted_at < ?",
    args: [now - 24 * 60 * 60 * 1000],
  });

  return result.rowsAffected > 0;
}

async function clearEmailLoginAttempts(database, secret, email, ipAddress) {
  const emailKey = createAttemptKey(secret, "email", `${email}\0${ipAddress}`);
  await database.execute({
    sql: "DELETE FROM admin_login_attempts WHERE attempt_key = ?",
    args: [emailKey],
  });
}

module.exports = { recordLoginAttempt, clearEmailLoginAttempts };
