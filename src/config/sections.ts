import menuData from "@/data/menu.json";
import homepageData from "@/data/homepage.json";

export interface PortalSubCategory {
  /** Urdu label for the sub-category */
  name: string;
  /** URL-safe slug for the sub-category */
  slug: string;
}

export interface PortalSection {
  /** Urdu label displayed in the navigation bar, section blocks, and mobile menu */
  name: string;
  /** URL slug for the section */
  slug: string;
  /** Show directly in the sticky main menu (true) or inside the "مزید" dropdown (false) */
  inMainMenu: boolean;
  /** Include as one of the primary category blocks on the homepage */
  featuredOnHome?: boolean;
  /** Short Urdu editorial description used on section archive pages */
  description?: string;
  /** Optional sub-categories shown as filter/navigation links on the section landing page */
  subCategories?: PortalSubCategory[];
  /** Urdu post tags that automatically map collection posts into this section */
  matchTags?: string[];
}

export const PORTAL_SECTIONS: PortalSection[] = (
  menuData.sections as PortalSection[]
).filter(s => Boolean(s?.name && s?.slug));

export const MAIN_MENU_SECTIONS = PORTAL_SECTIONS.filter(
  section => section.inMainMenu
);

export const MORE_MENU_SECTIONS = PORTAL_SECTIONS.filter(
  section => !section.inMainMenu
);

/** Sections ordered by homepage.json featuredSections (fallback to featuredOnHome flag) */
export const HOME_FEATURED_SECTIONS: PortalSection[] = (() => {
  const configuredOrder = Array.isArray(homepageData.featuredSections)
    ? homepageData.featuredSections
    : [];
  const bySlug = new Map(PORTAL_SECTIONS.map(s => [s.slug, s]));
  const ordered = configuredOrder
    .map(slug => bySlug.get(slug))
    .filter((s): s is PortalSection => Boolean(s));
  if (ordered.length > 0) return ordered.slice(0, 6);
  return PORTAL_SECTIONS.filter(section => section.featuredOnHome).slice(0, 6);
})();

export function getSectionBySlug(slug: string): PortalSection | undefined {
  return PORTAL_SECTIONS.find(section => section.slug === slug);
}
