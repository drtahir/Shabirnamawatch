import { defineCollection, type ImageFunction } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

export const BLOG_PATH = "src/content/posts";

const mediaRef = (image: ImageFunction) =>
  z.union([z.string().regex(/^(https?:\/\/|\/)/), image()]);

const posts = defineCollection({
  loader: glob({
    pattern: ["**/[^_]*.{md,mdx}", "!**/_*/**"],
    base: `./${BLOG_PATH}`,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional().nullable(),
      section: z.string().default("pakistan"),
      tags: z.array(z.string()).default(["عام"]),
      author: z.string().default("shabir-ahmed"),
      coverImage: mediaRef(image).optional(),
      coverImageAlt: z.string().optional(),
      imageCredit: z.string().optional(),
      featured: z.boolean().default(false),
      breaking: z.boolean().default(false),
      draft: z.boolean().default(false),
      // Optional video post metadata (kept for video posts inside /posts/)
      type: z.enum(["article", "video"]).default("article"),
      platform: z
        .enum(["youtube", "facebook", "tiktok", "none"])
        .nullable()
        .optional()
        .transform(val => val ?? "none"),
      videoUrl: z.string().optional(),
    }),
});

const videos = defineCollection({
  loader: glob({
    pattern: ["**/[^_]*.{md,mdx}", "!**/_*/**"],
    base: "./src/content/videos",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      youtubeId: z.string().regex(/^[a-zA-Z0-9_-]{6,}$/),
      category: z.string(),
      description: z.string(),
      thumbnail: mediaRef(image).optional(),
    }),
});

const gallery = defineCollection({
  loader: glob({
    pattern: ["**/[^_]*.{md,mdx}", "!**/_*/**"],
    base: "./src/content/gallery",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().optional(),
      images: z
        .array(
          z.object({
            image: mediaRef(image),
            alt: z.string().optional(),
            caption: z.string(),
            credit: z.string(),
          })
        )
        .min(1),
    }),
});

const pages = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/pages",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

const authors = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/authors",
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      photo: mediaRef(image),
      email: z.string().optional(),
      whatsapp: z.string().optional(),
      location: z.string().optional(),
    }),
});

export const collections = { posts, videos, gallery, pages, authors };
