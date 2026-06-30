import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { PdfViewer } from "@/components/landing/PdfViewer";
import { Services } from "@/components/landing/Services";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { ClientLogos } from "@/components/landing/ClientLogos";
import { Stats } from "@/components/landing/Stats";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { COMPANY } from "@/components/landing/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: "https://profile.landmarkgulf.com",
  logo: "https://profile.landmarkgulf.com/logo.svg",
  description: COMPANY.description,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  foundingDate: COMPANY.established,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Al Khobar",
    addressRegion: "Eastern Province",
    addressCountry: "SA",
  },
  sameAs: [COMPANY.websiteUrl],
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PdfViewer />
        <Services />
        <WhyChooseUs />
        <ClientLogos />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
