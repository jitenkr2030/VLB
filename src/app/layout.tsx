import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SessionProvider } from "@/components/providers/session-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LandConnect - भूमि खरीदने की बजाय जमीन discover + control + manage करें",
  description: "India's premier land management platform for farmers and users. Discover, lease, and manage agricultural and residential lands with smart deals and agreements.",
  keywords: ["land", "agriculture", "farming", "real estate", "lease", "partnership", "India", "भूमि"],
  authors: [{ name: "LandConnect Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "LandConnect",
    description: "India's premier land management platform",
    url: "https://landconnect.com",
    siteName: "LandConnect",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LandConnect",
    description: "India's premier land management platform",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <SessionProvider>
          {children}
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}
