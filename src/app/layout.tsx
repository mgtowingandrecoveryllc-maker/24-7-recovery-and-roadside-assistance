import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CallButton from "@/components/CallButton";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollRevealFallback from "@/components/ScrollRevealFallback";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://roadrecoveryservice.com"),
  title: {
    default: "24/7 Jump Start, Tyre Change & Car Recovery in Islamabad, Rawalpindi, Lahore & Murree",
    template: "%s | 24/7 Recovery and Roadside Assistance",
  },
  description:
    "Fast jump start, tyre change, air refill, and car recovery in Islamabad, Rawalpindi, Lahore & Murree. Available 24/7. Call 0326 9751717.",
  // TODO: Replace /logo.png with a custom 1200×630 branded share image for richer social previews
  openGraph: {
    title: "24/7 Car Recovery & Roadside Assistance in Islamabad, Rawalpindi, Lahore & Murree",
    description:
      "Fast jump start, tyre change, air refill, and car recovery in Islamabad, Rawalpindi, Lahore & Murree. Available 24/7. Call 0326 9751717.",
    url: "https://roadrecoveryservice.com",
    siteName: "24/7 Recovery and Roadside Assistance",
    type: "website",
    locale: "en_PK",
    images: [{ url: "/logo.png", alt: "24/7 Recovery and Roadside Assistance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Car Recovery & Roadside Assistance in Islamabad, Rawalpindi, Lahore & Murree",
    description:
      "Fast jump start, tyre change, air refill, and car recovery in Islamabad, Rawalpindi, Lahore & Murree. Available 24/7. Call 0326 9751717.",
    images: ["/logo.png"],
  },
  verification: {
    google: "A2yfMVZ2_uJTwBR5otQNI7c8lxs_Xb5X6DJUSP6QN6Q",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": "https://roadrecoveryservice.com/#business",
        name: "24/7 Recovery and Roadside Assistance",
        telephone: "+923269751717",
        email: "recoveryandroadsideassistance@gmail.com",
        url: "https://roadrecoveryservice.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "D01 jasim arcade , acantilado, Bahria Town Way, phase 7",
          addressLocality: "Islamabad",
          postalCode: "44011",
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 33.5176,
          longitude: 72.9569,
        },
        areaServed: [
          { "@type": "City", name: "Islamabad" },
          { "@type": "City", name: "Rawalpindi" },
          { "@type": "City", name: "Lahore" },
          { "@type": "City", name: "Murree" },
        ],
        openingHours: "Mo-Su 00:00-23:59",
        description:
          "Fast jump start, tyre change, air refill, and car recovery in Islamabad, Rawalpindi, Lahore & Murree. Available 24/7.",
        image: "https://roadrecoveryservice.com/logo.png",
        logo: "https://roadrecoveryservice.com/logo.png",
        priceRange: "PKR",
        sameAs: [
          "https://www.facebook.com/profile.php?id=61589899970081",
          "https://www.instagram.com/recoveryroadsideassistance/",
          "https://g.page/r/CU9GkiGmsFaAEAE",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://roadrecoveryservice.com/#website",
        name: "24/7 Recovery and Roadside Assistance",
        url: "https://roadrecoveryservice.com",
        publisher: { "@id": "https://roadrecoveryservice.com/#business" },
      },
    ],
  };

  return (
    <html lang="en-PK" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CallButton />
        <WhatsAppButton />
        <ScrollRevealFallback />
      </body>
    </html>
  );
}
