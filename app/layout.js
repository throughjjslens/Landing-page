import { Cormorant_Garamond, Outfit } from "next/font/google";
import StructuredData from "./components/StructuredData";
import { BRAND } from "../lib/siteContent";
import "./globals.css";
import "./motion.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const TITLE = "Wedding & Celebration Content Creator in the DMV | Through JJ's Lens";

export const metadata = {
  metadataBase: new URL(BRAND.url),
  title: TITLE,
  description: BRAND.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${BRAND.eyebrow} ${BRAND.name}`,
    title: TITLE,
    description: BRAND.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  // Let Google show full-size images and video previews.
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-video-preview": -1,
    "max-snippet": -1,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2EEE6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <StructuredData />
      </body>
    </html>
  );
}
