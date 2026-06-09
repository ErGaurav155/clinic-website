import type { MetadataRoute } from "next";

const routes = ["", "/services", "/doctors", "/appointment", "/contact", "/about", "/book-appointment"];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://clinic.example.com";
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}
