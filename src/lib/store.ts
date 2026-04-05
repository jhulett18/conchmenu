import type { MenuResponse } from "@/types";

const menus = new Map<string, MenuResponse>();

function generateSlug(businessName: string): string {
  const base = businessName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 30);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base}-${suffix}`;
}

export function createMenu(data: {
  businessName: string;
  tagline: string;
  specials: { name: string; description: string; price: string }[];
  colorTheme: string;
}): MenuResponse {
  const slug = generateSlug(data.businessName);
  const menu: MenuResponse = {
    slug,
    businessName: data.businessName,
    tagline: data.tagline,
    specials: data.specials,
    colorTheme: data.colorTheme,
    createdAt: new Date().toISOString(),
  };
  menus.set(slug, menu);
  return menu;
}

export function getMenu(slug: string): MenuResponse | undefined {
  return menus.get(slug);
}
