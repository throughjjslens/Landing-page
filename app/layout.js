import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Through JJ's Lens | Coming soon",
  description:
    "Wedding and celebration content creation. Our new website is coming soon. Now booking 2027 and 2028.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFCF6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
