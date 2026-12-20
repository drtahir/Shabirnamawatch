import type { APIRoute } from "astro";

const getRobotsTxt = (sitemapURL: URL, newsSitemapURL: URL) =>
  `User-agent: *
Allow: /
Disallow: /admin/

Sitemap: ${sitemapURL.href}
Sitemap: ${newsSitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL("sitemap-index.xml", site);
  const newsSitemapURL = new URL("news-sitemap.xml", site);
  return new Response(getRobotsTxt(sitemapURL, newsSitemapURL), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
