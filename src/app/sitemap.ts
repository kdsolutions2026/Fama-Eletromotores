import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/catalogo",
    ...categories.map((category) => `/catalogo/${category.slug}`),
    "/sobre",
    "/contato",
    "/politica-de-privacidade",
  ].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
