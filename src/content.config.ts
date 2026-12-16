import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Posts are written by Karen Marie in the admin page (/admin).
// Each post is one Markdown file in src/content/posts.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    image: z.string().optional(),
    linkedin: z.string().url().optional().or(z.literal("")),
  }),
});

export const collections = { posts };
