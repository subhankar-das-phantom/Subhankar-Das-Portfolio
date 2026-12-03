import type { MetadataRoute } from "next";
import { getPublishedSlugs } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://subhankar-das.vercel.app";
  const blogRoutes = getPublishedSlugs().map((slug) => `/blog/${slug}`);
  const routes = [
    "",
    "/work",
    "/work/bharat-enterprise",
    "/work/vca",
    "/work/shop-inventory-ledger",
    "/work/accountly",
    "/work/personal-finance-tracker",
    "/work/evora",
    "/blog",
    ...blogRoutes,
    "/about",
    "/contact",
    "/resume",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route === "/work" || route === "/blog" || route.startsWith("/work/")
        ? 0.85
        : route.startsWith("/blog/")
        ? 0.8
        : 0.6,
  }));
}
