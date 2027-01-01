/**
 * Content collections — the single source of truth for portfolio data.
 * Each schema is validated at build time, so a missing field or a broken
 * image path fails `npm run build` instead of shipping a broken page.
 *
 * Add a project:      new file in src/content/projects/
 * Add a job:          new file in src/content/experience/
 * Add education:      entry in src/content/education.json
 * Add a certificate:  entry in src/content/certificates.json
 */
import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** One sentence shown on cards. */
        summary: z.string(),
        /** The problem the project solves. */
        problem: z.string(),
        /** What was built — main features. */
        solution: z.string(),
        /** Your role in the project. */
        role: z.string(),
        /** Home page card: a short headline and a two- or three-word role. */
        headline: z.string().optional(),
        shortRole: z.string().optional(),
        /** Section on /project: "development" (web, AI/ML) or "design" (graphic design). */
        type: z.enum(["development", "design"]),
        category: z.string(),
        /** Filter groups in the development section. Leave empty to show the project under "All" only. */
        filters: z.array(z.enum(["web", "desktop", "ai-ml", "fullstack"])).default([]),
        year: z.number().int(),
        stack: z.array(z.string()),
        /** Big numbers shown in the home page folder in place of the cover. */
        stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
        /** Shown on the home page (the first four by `order`). */
        featured: z.boolean().default(false),
        /** Sort order on /project — lower comes first. */
        order: z.number(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Short demo video in public/, shown on the detail page with the cover as poster. */
        video: z.string().startsWith("/").optional(),
        links: z
          .object({
            demo: z.url().optional(),
            github: z.url().optional(),
            /** Any other link, e.g. Instagram or Behance. */
            other: z.object({ label: z.string(), url: z.url() }).optional(),
          })
          .default({}),

        /* ---- Case study (/project/[slug]) ----------------------------
           A project gets its own detail page when `process` has at least
           one step. Leave these out for projects that only need a card. */

        /** "Process & Challenges": what was hard and how it was solved. */
        process: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
        /** "Results": outcomes, ideally measurable. */
        results: z.array(z.string()).default([]),
        /** Extra screenshots for the gallery (the cover is shown at the top). */
        gallery: z
          .array(z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() }))
          .default([]),
      })
      .refine((p) => !p.cover || (p.coverAlt && p.coverAlt.length > 0), {
        message: "Projects with a cover image need descriptive coverAlt text.",
        path: ["coverAlt"],
      }),
});

const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: ({ image }) =>
    z.object({
      role: z.string(),
      company: z.string(),
      companyUrl: z.url().optional(),
      logo: image().optional(),
      logoAlt: z.string().optional(),
      /** Free-form date range label, e.g. "2026 – Present". */
      period: z.string(),
      /** Used for sorting — newest first. */
      startYear: z.number().int(),
      summary: z.string().optional(),
      /** Small pills under the period. */
      tags: z.array(z.string()).default([]),
      highlights: z.array(z.string()).default([]),
    }),
});

const education = defineCollection({
  loader: file("./src/content/education.json"),
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    period: z.string(),
    startYear: z.number().int(),
    gpa: z.string().optional(),
    gpaScale: z.string().optional(),
    location: z.string().optional(),
  }),
});

const certificates = defineCollection({
  loader: file("./src/content/certificates.json"),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    year: z.number().int(),
    url: z.url().optional(),
  }),
});

export const collections = { projects, experience, education, certificates };
