import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { SITE_DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.role}`,
    short_name: "Omar Aly",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#06090F",
    theme_color: "#06090F",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
