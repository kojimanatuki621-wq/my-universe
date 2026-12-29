export const mainNavigation = [
  { href: "/", label: "HOME", description: "Your overview", color: "#8194a6" },
  { href: "/library", label: "LIBRARY", description: "Saved knowledge", color: "#b59b68" },
  { href: "/my-life", label: "MY LIFE", description: "Life management", color: "#849b8b" },
  { href: "/my-interests", label: "MY INTERESTS", description: "Interests & collections", color: "#9388a8" },
  { href: "/my-works", label: "MY WORKS", description: "Projects & creations", color: "#a18c7d" },
  { href: "/ai-room", label: "AI ROOM", description: "Your AI workspace", color: "#b58e9b" },
] as const;

export const settingsNavigation = {
  href: "/settings",
  label: "SETTINGS",
} as const;
