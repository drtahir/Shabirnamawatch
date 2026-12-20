import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPostUrl } from "@/utils/getPostPaths";
import config from "@/config";

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ?? new URL(config.site.url);
  const cutoff = Date.now() - TWO_DAYS_MS;

  const recentArticles = (
    await getCollection("posts", ({ data }) => !data.draft)
  )
    .filter(post => post.data.publishDate.getTime() >= cutoff)
    .sort(
      (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime()
    )
    .slice(0, 1000);

  const itemsXml = recentArticles
    .map(post => {
      const path = getPostUrl(post.id, post.filePath, config.site.lang).replace(
        /^\//,
        ""
      );
      const url = new URL(path, baseUrl).href;
      const pubDate = post.data.publishDate.toISOString();
      const title = escapeXml(post.data.title);
      const pubName = escapeXml(config.site.title);
      const lang = escapeXml(config.site.lang || "ur");

      return `  <url>
    <loc>${escapeXml(url)}</loc>
    <news:news>
      <news:publication>
        <news:name>${pubName}</news:name>
        <news:language>${lang}</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${title}</news:title>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${itemsXml}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
