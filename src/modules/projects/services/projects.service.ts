import "server-only";
import { projectsData } from "../data/projects.data";
import type { Project } from "../types/project.types";

export async function fetchProjects(): Promise<readonly Project[]> {
  // TODO: replace with the real source (CMS/API).
  return projectsData;
}
