import type { MetadataRoute } from "next";

const baseUrl = "https://indosellertools.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

export const dynamic = "force-static";
