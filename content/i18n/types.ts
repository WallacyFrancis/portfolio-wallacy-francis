import type { Messages } from "@/content/i18n/en";
import type { Project } from "@/content/projects";

/**
 * A translation of the English content. `experiences` follows the order of
 * EXPERIENCES (and of each company's positions) in content/site.ts.
 */
export type Translation = {
  ui: Messages;
  site: { description: string };
  profile: { role: string; slogan: string; about: string; currently: string[] };
  experiences: { company?: string; positions: { title: string; description: string }[] }[];
  projects: Record<string, Pick<Project, "role" | "description" | "points" | "workedOn" | "learned">>;
  categories: Record<string, string>;
  /** Skill and technology names that have a translation. */
  terms: Record<string, string>;
};
