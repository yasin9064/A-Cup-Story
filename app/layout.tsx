import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://acupstory.cafe"),
  title: "A Cup Story - Every Cup Tells a Story | Café in Kishanganj, Bihar",
  description:
    "A Cup Story is a cozy café in Kishanganj, Bihar serving premium coffee, refreshing beverages, and delicious desserts. Open daily 8 AM - 10:30 PM. Visit us at GARIWAN MOHALLA CHOWK, Gadibaan Mohalla.",
  keywords: [
    "A Cup Story",
    "café in Kishanganj",
    "coffee shop Bihar",
    "best café Kishanganj",
    "coffee and desserts",
    "cozy café",
    "Gadibaan Mohalla café",
  ],
  authors: [{ name: "A Cup Story" }],
  openGraph: {
    title: "A Cup Story - Every Cup Tells a Story",
    description:
      "Experience premium coffee and warm hospitality at A Cup Story, your neighborhood café in Kishanganj, Bihar.",
    type: "website",
    locale: "en_IN",
    siteName: "A Cup Story",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "A Cup Story Café",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Cup Story - Every Cup Tells a Story",
    description: "Premium coffee and warm hospitality in Kishanganj, Bihar",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CafeOrCoffeeShop",
              name: "A Cup Story",
              image: "/og-image.jpg",
              description:
                "Cozy café serving premium coffee, beverages, and desserts in Kishanganj, Bihar",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "GARIWAN MOHALLA CHOWK, near Aata Chakki, Gadibaan Mohalla",
                addressLocality: "Kishanganj",
                addressRegion: "Bihar",
                postalCode: "855107",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 26.099604,
                longitude: 87.942813,
              },
              telephone: "+91 123 456 7890",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "08:00",
                  closes: "22:30",
                },
              ],
              priceRange: "$$",
              servesCuisine: "Coffee, Beverages, Desserts",
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
