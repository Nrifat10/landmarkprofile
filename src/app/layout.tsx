import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const SITE_URL = "https://profile.landmarkgulf.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Landmark Inter Gulf LLC | Construction, Manpower & Industrial Services",
    template: "%s | Landmark Inter Gulf LLC",
  },
  description:
    "Trusted partner delivering construction, manpower, maintenance, industrial support and project solutions across Saudi Arabia. View our premium company profile.",
  keywords: [
    "Landmark Inter Gulf LLC",
    "construction company Saudi Arabia",
    "manpower supply Saudi Arabia",
    "equipment rental Saudi Arabia",
    "industrial services KSA",
    "project management Saudi Arabia",
    "industrial maintenance",
    "Vision 2030",
    "manpower supply Riyadh",
    "construction Jubail",
  ],
  authors: [{ name: "Landmark Inter Gulf LLC" }],
  creator: "Landmark Inter Gulf LLC",
  publisher: "Landmark Inter Gulf LLC",
  alternates: {
    canonical: SITE_URL,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Landmark Inter Gulf LLC | Construction • Industrial Services • Manpower Supply",
    description:
      "Trusted partner delivering construction, manpower, maintenance, industrial support and project solutions across Saudi Arabia.",
    url: SITE_URL,
    siteName: "Landmark Inter Gulf LLC",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Landmark Inter Gulf LLC — Construction, Industrial Services & Manpower Supply across Saudi Arabia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landmark Inter Gulf LLC",
    description:
      "Construction • Industrial Services • Manpower Supply — delivering excellence across Saudi Arabia.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#0B2343",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
