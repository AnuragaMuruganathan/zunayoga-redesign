import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// SharpSans No1 is the typeface of the Zuna Yoga wordmark and the original site.
const sharpSans = localFont({
  src: [
    { path: "./fonts/SharpSansNo1Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/SharpSansNo1LightItalic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/SharpSansNo1Book.woff2", weight: "400", style: "normal" },
    { path: "./fonts/SharpSansNo1BookItalic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/SharpSansNo1Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-sharp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zuna Yoga | School of Yoga & Meditation",
  description:
    "An integrated education in breath, body and presence. Yoga and meditation teacher trainings in Bali since 2009.",
};

export const viewport: Viewport = {
  themeColor: "#1c1d18",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sharpSans.variable}>
      <body>{children}</body>
    </html>
  );
}
