import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";

const imageExtension = /\.(avif|gif|jpe?g|png|webp)$/i;

export async function getBlogImageAssets(): Promise<string[]> {
  const imageDirectory = path.join(process.cwd(), "public", "img");
  const entries = await readdir(imageDirectory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && imageExtension.test(entry.name))
    .map((entry) => `/img/${encodeURIComponent(entry.name)}`)
    .sort((left, right) => left.localeCompare(right));
}
