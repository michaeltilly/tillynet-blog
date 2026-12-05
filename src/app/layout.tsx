import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "TillyNet",
    template: "%s | TillyNet",
  },
  description:
    "Michael Tillman is a consulting network engineer specializing in Cisco enterprise infrastructure, network automation and AI. Designs, case studies and lab work.",
  metadataBase: new URL("https://blog.tillynet.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://blog.tillynet.com",
    siteName: "TillyNet",
    title: "TillyNet - Michael Tillman | Consulting Network Engineer",
    description:
      "Michael Tillman is a consulting network engineer specializing in Cisco enterprise infrastructure, network automation and AI. Designs, case studies and lab work.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TillyNet",
    description:
      "Michael Tillman is a consulting network engineer specializing in Cisco enterprise infrastructure, network automation and AI. Designs, case studies and lab work.",
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
