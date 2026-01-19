import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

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

export const metadata = {
  metadataBase: new URL("https://essenco.uk"),
  title: {
    default: "Essenco Limited | International Engineering Products Trading & Services",
    template: "%s | Essenco Limited",
  },
  description:
    "Essenco Limited is your trusted global partner for precision engineering solutions. We deliver quality industrial products and expert services to clients worldwide in Oil & Gas, Energy, Manufacturing, and more.",
  keywords: [
    "engineering products",
    "industrial trading",
    "engineering services",
    "oil and gas equipment",
    "energy solutions",
    "manufacturing equipment",
    "industrial supplies",
    "engineering procurement",
    "UK engineering company",
    "international trading",
    "Essenco Limited",
    "precision engineering",
  ],
  authors: [{ name: "Essenco Limited" }],
  creator: "Essenco Limited",
  publisher: "Essenco Limited",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://essenco.uk",
    siteName: "Essenco Limited",
    title: "Essenco Limited | International Engineering Products Trading & Services",
    description:
      "Your trusted global partner for precision engineering solutions. Quality industrial products and expert services for Oil & Gas, Energy, Manufacturing, and more.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Essenco Limited - Engineering Products Trading & Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Essenco Limited | International Engineering Products Trading & Services",
    description:
      "Your trusted global partner for precision engineering solutions. Quality industrial products and expert services worldwide.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes when you have them
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  alternates: {
    canonical: "https://essenco.uk",
  },
  category: "Engineering",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0A1628" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#home" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
