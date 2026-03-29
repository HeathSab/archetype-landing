import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Archetype | Invest Like the Legends",
  description:
    "AI-powered stock analysis through the lens of Buffett, Lynch, and Dalio. Choose your investment philosophy and get analysis filtered through the world's greatest investors. Join the waitlist.",
  keywords: [
    "AI investing",
    "Warren Buffett",
    "Peter Lynch",
    "Ray Dalio",
    "stock analysis",
    "investment philosophy",
    "AI stock picker",
  ],
  authors: [{ name: "Archetype" }],
  openGraph: {
    title: "Archetype | Invest Like the Legends",
    description:
      "Choose your investment philosophy. Get AI-powered analysis through the lens of Buffett, Lynch, or Dalio.",
    type: "website",
    siteName: "Archetype",
  },
  twitter: {
    card: "summary_large_image",
    title: "Archetype | Invest Like the Legends",
    description:
      "Choose your investment philosophy. Get AI-powered analysis through the lens of Buffett, Lynch, or Dalio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Archetype",
              applicationCategory: "FinanceApplication",
              description:
                "AI-powered investment analysis through the lens of legendary investors — Buffett, Lynch, Dalio.",
              offers: [
                { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free" },
                { "@type": "Offer", price: "9.99", priceCurrency: "USD", name: "Pro" },
                { "@type": "Offer", price: "24.99", priceCurrency: "USD", name: "Premium" },
              ],
            }),
          }}
        />
      </head>
      <body className={`min-h-full font-sans`} style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
