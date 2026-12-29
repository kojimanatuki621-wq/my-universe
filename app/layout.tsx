import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "./components/app-shell";

export const metadata: Metadata = {
  title: {
    default: "MY UNIVERSE",
    template: "%s | MY UNIVERSE",
  },
  description: "A personal space for your life, interests, knowledge, and works.",
  applicationName: "MY UNIVERSE",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#f5f6f7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
