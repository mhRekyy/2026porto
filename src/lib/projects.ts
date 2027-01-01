import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** A project has its own detail page when it has at least one process step. */
export const hasCaseStudy = (project: Project) => project.data.process.length > 0;

/** URL of the project's detail page, or undefined when it has none. */
export const caseStudyUrl = (project: Project) =>
  hasCaseStudy(project) ? `/project/${project.id}/` : undefined;

/** All projects, strongest first (see `order` in each file). */
export async function getProjects(filter?: (project: Project) => boolean) {
  const projects = await getCollection("projects", filter);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Shared view-transition names, so a card's cover and title morph into its detail page. */
export const transitionNames = (project: Project) => ({
  cover: `project-cover-${project.id}`,
  title: `project-title-${project.id}`,
});
