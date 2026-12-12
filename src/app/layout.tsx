import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { SmoothExperienceProvider } from "@/components/SmoothExperienceProvider";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { MessageSquare } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${siteConfig.name} | Websites, E-commerce, Custom Software & AI Solutions`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Websites, E-commerce Online Stores, Custom Software, CRMs, and 24/7 AI Assistants built by ClarixForge Technologies (Najafgarh, Delhi, India) for clients in India, US, UK, and Australia.",
  keywords: [
    "Website Development Delhi",
    "E-commerce Website Development India",
    "Custom Software Development Agency",
    "AI Chatbot Agency India",
    "Business Automation Najafgarh Delhi",
    "Next.js SaaS Development",
    "ClarixForge Technologies",
  ],
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "c9O13PwMwbvWQLJWZ9BYI8FpEJ0MLEX2Um8wAHegqkA",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Websites, E-commerce Stores, Custom Software & 24/7 AI Assistants built for real business growth.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Websites, E-commerce Stores, Custom Software & 24/7 AI Assistants built for real business growth.",
    images: ["/opengraph-image"],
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
      className={`${jakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#E89B3C]/30 selection:text-[#F7F5F0]">
        <JsonLdSchema />
        <Navbar />
        <SmoothExperienceProvider>
          <main className="min-h-[calc(100vh-160px)]">{children}</main>
          <Footer />
        </SmoothExperienceProvider>
        <WhatsAppLink
          href={getWhatsAppUrl()}
          source="floating_cta"
          dataFollowText="WHATSAPP"
          ariaLabel="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#101014]/95 px-4 py-3 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md transition-transform hover:scale-105"
        >
          <MessageSquare className="h-4 w-4 text-emerald-400" />
          <span className="hidden sm:inline">WhatsApp: +91 93528 96072</span>
        </WhatsAppLink>
        <AiAssistantWidget />
        <ConsentAnalytics />
      </body>
    </html>
  );
}
