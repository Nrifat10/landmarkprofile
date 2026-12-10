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
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://profile.landmarkgulf.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Landmark Inter Gulf Co. LLC | Official Company Profile",
    template: "%s | Landmark Inter Gulf Co. LLC",
  },
  description:
    "Saudi Aramco Registered Vendor (No. 10121905) delivering Manpower Supply, Equipment Rental, Car & Transport, Hospitality, Petrol Station Services & Industrial Trading across Saudi Arabia.",
  keywords: [
    "Landmark Inter Gulf Co. LLC",
    "Saudi Aramco Registered Vendor 10121905",
    "manpower supply Saudi Arabia",
    "equipment rental Jubail",
    "car rental and transport KSA",
    "hospitality staffing Saudi Arabia",
    "petrol station manpower KSA",
    "industrial trading Saudi Arabia",
    "Jubail manpower company",
    "Vision 2030",
  ],
  authors: [{ name: "Landmark Inter Gulf Co. LLC" }],
  creator: "Landmark Inter Gulf Co. LLC",
  publisher: "Landmark Inter Gulf Co. LLC",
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
    title: "Landmark Inter Gulf Co. LLC | Saudi Aramco Registered Vendor",
    description:
      "Building Workforce. Delivering Strength. View the official digital company profile of Landmark Inter Gulf Co. LLC — Jubail, Saudi Arabia.",
    url: SITE_URL,
    siteName: "Landmark Inter Gulf Co. LLC",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Landmark Inter Gulf Co. LLC — Official Company Profile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landmark Inter Gulf Co. LLC | Company Profile",
    description:
      "Saudi Aramco Registered Vendor (No. 10121905) — Manpower, Equipment Rental, Transport, Hospitality, Petrol Stations & Industrial Trading across KSA.",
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
  themeColor: "#091B34",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground selection:bg-gold/25 selection:text-navy`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
