import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MY UNIVERSE",
    short_name: "MY UNIVERSE",
    description: "A personal space for your life, interests, knowledge, and works.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f6f7",
    theme_color: "#f5f6f7",
    lang: "ja",
  };
}
