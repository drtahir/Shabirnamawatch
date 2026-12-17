import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({
    pattern: ["**/[^_]*.{md,mdx}", "!**/_*/**"],
    base: `./${BLOG_PATH}`,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      tags: z.array(z.string()).default(["عام"]),
      type: z.enum(["article", "video"]).default("article"),
      platform: z
        .enum(["youtube", "facebook", "tiktok", "none"])
        .nullable()
        .optional()
        .transform(val => val ?? "none"),
      videoUrl: z.string().optional(),
      thumbnail: z
        .union([z.string().regex(/^(https?:\/\/|\/)/), image()])
        .optional(),
      thumbnailAlt: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
