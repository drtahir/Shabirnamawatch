import rss from "@astrojs/rss";
import type { APIContext, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { PORTAL_SECTIONS, type PortalSection } from "@/config/sections";
import { getSectionItems } from "@/utils/sectionContent";
import config from "@/config";

export const getStaticPaths = (() => {
  return PORTAL_SECTIONS.map(section => ({
    params: { slug: section.slug },
    props: { section },
  }));
}) satisfies GetStaticPaths;

export async function GET(context: APIContext) {
  const { section } = context.props as { section: PortalSection };
  const allPosts = await getCollection("posts", ({ data }) => !data.draft);
  const items = getSectionItems(
    section,
    allPosts,
    config.site.lang,
    config.site.timezone
  );

  return rss({
    title: `${section.name} — ${config.site.title}`,
    description:
      section.description ?? `${section.name} کی تازہ ترین خبریں اور رپورٹس۔`,
    site: config.site.url,
    customData: "<language>ur-pk</language>",
    items: items.map(item => ({
      link: item.href,
      title: item.title,
      description: item.summary ?? item.title,
      pubDate: item.pubDate,
      categories: [section.name, ...(item.subMeta ? [item.subMeta] : [])],
    })),
  });
}
