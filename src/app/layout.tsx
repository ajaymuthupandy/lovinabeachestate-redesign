import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lovinabeachestate.com"),
  title: "Lovina Beach Estate Bali | Private Beach Estate in North Bali",
  description:
    "Three private villas in Lovina, North Bali — up to 19 bedrooms for family stays, retreats and events, weddings and celebrations. Request availability.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lovina Beach Estate Bali | Private Beach Estate in North Bali",
    description: "Three private villas in Lovina, North Bali — up to 19 bedrooms for family stays, retreats, weddings and celebrations.",
    siteName: "Lovina Beach Estate Bali",
    type: "website",
    locale: "en",
  },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
