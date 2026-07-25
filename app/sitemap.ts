import type { MetadataRoute } from "next";

import { SERVICES } from "lib/services";
import { getSiteUrl } from "lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = ["", "/yphresies", "/epikoinonia", "/privacy", "/cookies"].map(
    (path) => ({
      url: `${siteUrl}${path || "/"}`,
      lastModified,
      changeFrequency: path === "" || path === "/yphresies" || path === "/epikoinonia" ? "weekly" : "yearly",
      priority: path === "" ? 1 : path === "/yphresies" || path === "/epikoinonia" ? 0.9 : 0.3,
    }),
  );

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${siteUrl}/yphresies/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Partner pages are noindex — omit from sitemap
  return [...staticRoutes, ...serviceRoutes];
}
