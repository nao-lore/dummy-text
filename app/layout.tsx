import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
  title: "Placeholder Text Generator - Generate Dummy Text | dummy-text",
  description:
    "Free online placeholder text generator for designers and developers. Generate dummy text in multiple styles including standard filler, technical jargon, and business speak. Copy with one click.",
  keywords: [
    "placeholder text generator",
    "dummy text",
    "filler text",
    "sample text generator",
    "random text",
    "lorem generator",
  ],
  authors: [{ name: "dummy-text" }],
  openGraph: {
    title: "Placeholder Text Generator - Generate Dummy Text",
    description:
      "Free online tool to generate placeholder text for design and development. Multiple styles, customizable output, instant copy.",
    url: "https://dummy-text.vercel.app",
    siteName: "dummy-text",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Placeholder Text Generator - Generate Dummy Text",
    description:
      "Free online tool to generate placeholder text for design and development. Multiple styles, customizable output, instant copy.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://dummy-text.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Placeholder Text Generator",
              description:
                "Free online placeholder text generator for designers and developers. Generate dummy text in multiple styles with customizable paragraph, sentence, and word counts.",
              url: "https://dummy-text.vercel.app",
              applicationCategory: "DesignApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              featureList: [
                "Generate placeholder text in multiple styles",
                "Customizable paragraph, sentence, and word counts",
                "Standard filler, technical jargon, and business speak modes",
                "Optional HTML tag wrapping",
                "One-click copy to clipboard",
                "Real-time word and character count",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
