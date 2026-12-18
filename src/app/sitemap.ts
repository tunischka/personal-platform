import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.tunagokgoz.com";
  const paths = [
    "/",
    "/cv",
    "/projects",
    "/projects/michelangelo-pentest",
    "/projects/blue",
    "/projects/wonderland",
    "/projects/angler-exploit-kit",
    "/projects/vulnversity",
    "/ttunatartare",
    "/ttunatartare/reviews",
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
