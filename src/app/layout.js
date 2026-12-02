import { Geist, Geist_Mono } from "next/font/google";
import { getSiteProfile } from "@/services/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { name, title } = getSiteProfile();

// Default metadata. Full SEO metadata (Open Graph, canonical URLs, and so on)
// is added in Phase 19.
export const metadata = {
  title: {
    default: `${name} — ${title}`,
    template: `%s — ${name}`,
  },
  description: `Portfolio of ${name}, ${title}.`,
};

// Permanent dark theme: browser UI and native controls match the background.
export const viewport = {
  themeColor: "#0e0e10",
  colorScheme: "dark",
};

// Root layout: document structure, fonts, and global CSS only.
// Portfolio and admin areas provide their own layouts.
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
