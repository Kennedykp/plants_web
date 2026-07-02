import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { ThemeScript } from "@/components/theme-script";

export const metadata: Metadata = {
  title: "Verdant | Bring Nature Home",
  description:
    "Premium houseplants, considered planters, and care support for modern homes.",
  metadataBase: new URL("https://verdant.example")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="antialiased">
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
