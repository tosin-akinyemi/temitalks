import type { Metadata, Viewport } from "next";
import "@fontsource/gloock/400.css";
import "@fontsource/libre-caslon-text/400-italic.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "./globals.css";
import { site } from "@/content";

export const metadata: Metadata = {
  title: `${site.name}, ${site.role}`,
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#FBFAF8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
