import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { site } from "@/lib/site";
import FloatingContact from "@/components/FloatingContact";
import ServicesImagePopup from "@/components/ServicesImagePopup";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Electrician & Home Services in Dubai | P-FIX Technical Services",
  description:
    "Reliable electrical, wall painting, plumbing and home maintenance services across Dubai. From electrical repairs and installations to fresh wall finishes and plumbing fixes, with clear pricing before work begins.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Electrician & Home Services in Dubai | P-FIX Technical Services",
    description:
      "Electrical, wall painting, plumbing and home maintenance services across Dubai, delivered by the P-FIX Technical Services team with clear pricing.",
    url: "/",
    siteName: "P-FIX Technical Services",
    type: "website",
    locale: "en_AE",
  },
};

export const viewport: Viewport = { themeColor: "#00732f" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Ads Tag */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18532298318"
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-18532298318');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased">{children}<FloatingContact /><ServicesImagePopup /></body>
    </html>
  );
}





