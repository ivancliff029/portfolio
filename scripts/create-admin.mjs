import { createInterface } from "node:readline";
import nextEnv from "@next/env";
import { createClient } from "@libsql/client";
import passwordHash from "../lib/auth/password.cjs";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const { hashPassword } = passwordHash;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ask(question) {
  return new Promise((resolve) => {
    const interface_ = createInterface({ input: process.stdin, output: process.stdout });
    interface_.question(question, (answer) => {
      interface_.close();
      resolve(answer.trim());
    });
  });
}

function askHidden(question) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error("Run this command in an interactive terminal so the password can be hidden.");
  }

  return new Promise((resolve, reject) => {
    let value = "";
    const input = process.stdin;
    process.stdout.write(question);
    input.setRawMode(true);
    input.setEncoding("utf8");
    input.resume();

    const cleanup = () => {
      input.removeListener("data", onData);
      input.setRawMode(false);
      input.pause();
      process.stdout.write("\n");
    };

    const onData = (key) => {
      if (key === "\u0003") {
        cleanup();
        reject(new Error("Admin setup cancelled."));
      } else if (key === "\r" || key === "\n") {
        cleanup();
        resolve(value);
      } else if (key === "\u007f" || key === "\b") {
        value = value.slice(0, -1);
      } else if (key >= " ") {
        value += key;
      }
    };

    input.on("data", onData);
  });
}

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) {
  throw new Error("Set TURSO_DATABASE_URL before creating the admin account.");
}
if (!url.startsWith("file:") && !authToken) {
  throw new Error("Set TURSO_AUTH_TOKEN for the Turso database.");
}

const email = (await ask("Admin email: ")).toLowerCase();
if (email.length > 254 || !emailPattern.test(email)) {
  throw new Error("Enter a valid email address (maximum 254 characters).");
}

const password = await askHidden("Admin password (12-128 characters): ");
const confirmation = await askHidden("Confirm password: ");
if (password !== confirmation) {
  throw new Error("Passwords do not match.");
}

const database = createClient({ url, authToken });
try {
  const existingAdmin = await database.execute("SELECT id FROM admin_users LIMIT 1");
  if (existingAdmin.rows.length > 0) {
    throw new Error("An admin account already exists. Public account creation is disabled.");
  }

  const passwordHashValue = await hashPassword(password);
  await database.execute({
    sql: "INSERT INTO admin_users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
    args: ["owner", email, passwordHashValue, Date.now()],
  });
  console.log(`Created the admin account for ${email}.`);
} finally {
  database.close();
}
