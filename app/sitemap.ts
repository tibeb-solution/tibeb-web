import type { MetadataRoute } from "next";

const base = "https://www.tibeb.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base },
    { url: `${base}/contact` },
    { url: `${base}/founders` },
    { url: `${base}/privacy` },
    { url: `${base}/terms` },
    { url: `${base}/work/social-media` },
    { url: `${base}/work/software` },
  ];
}
