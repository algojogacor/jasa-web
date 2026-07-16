import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.roleLabel}`,
    short_name: siteConfig.name,
    description: siteConfig.metaDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f6efe0",
    theme_color: "#161513",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
