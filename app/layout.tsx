import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import CursorGlow from "./cursor-glow";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tibeb | Digital experiences that move people",
  description:
    "Tibeb builds thoughtful websites, digital products, and social media strategies for ambitious brands.",
  icons: {
    icon: "/favicon.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-initializer" strategy="beforeInteractive">
          {`(() => {
  try {
    const savedTheme = window.localStorage.getItem("tibeb-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();`}
        </Script>
      </head>
      <body>
        <CursorGlow />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
