import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import logo from "@/assets/logo.svg";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Cookbook", template: "%s | Cookbook" },
  description: "A cookbook for your own recipes.",
  icons: { icon: { url: logo.src, type: "image/svg+xml" } },
};

// Colors the browser's own bars on a phone to match the page background.
export const viewport: Viewport = { themeColor: "#171412" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
