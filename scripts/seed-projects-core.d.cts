import type { Client } from "@libsql/client";

interface SeedProject {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  githubUrl?: string;
  deploymentUrl?: string;
  tags: string[];
}

export function seedProjects(database: Client, projects: SeedProject[]): Promise<number>;
