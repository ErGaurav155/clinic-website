import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { clinicConfig } from "@/lib/clinicConfig";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://clinic.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinicConfig.clinicName} | Premium Clinic in ${clinicConfig.city}`,
    template: `%s | ${clinicConfig.clinicName}`
  },
  description: "Book appointments with trusted doctors and get personalized care at a modern clinic near you.",
  openGraph: {
    title: clinicConfig.clinicName,
    description: "Expert healthcare, simple booking, WhatsApp confirmations, and specialist doctors.",
    url: siteUrl,
    siteName: clinicConfig.clinicName,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: clinicConfig.clinicName,
    address: clinicConfig.address,
    telephone: clinicConfig.phoneNumber,
    url: siteUrl,
    medicalSpecialty: clinicConfig.services.map((service) => service.title),
    openingHours: clinicConfig.businessHours
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} medical-shell antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Navbar />
        {children}
        <Footer />
        <StickyMobileCTA />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
