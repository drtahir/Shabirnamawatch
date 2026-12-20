import type { CollectionEntry } from "astro:content";
import { postFilter } from "./postFilter";

/**
 * Returns posts that are eligible to be shown to users, sorted by “last updated”
 * descending (uses `updatedDate` when present, otherwise `publishDate`).
 */
export function getSortedPosts(posts: CollectionEntry<"posts">[]) {
  return posts
    .filter(postFilter)
    .sort(
      (a, b) =>
        Math.floor(
          new Date(b.data.updatedDate ?? b.data.publishDate).getTime() / 1000
        ) -
        Math.floor(
          new Date(a.data.updatedDate ?? a.data.publishDate).getTime() / 1000
        )
    );
}
