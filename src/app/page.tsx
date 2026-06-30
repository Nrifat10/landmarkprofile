import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { PdfViewer } from "@/components/landing/PdfViewer";
import { Services } from "@/components/landing/Services";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { Stats } from "@/components/landing/Stats";
import { CeoMessage } from "@/components/landing/CeoMessage";
import { ClientLogos } from "@/components/landing/ClientLogos";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { COMPANY } from "@/components/landing/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: "https://profile.landmarkgulf.com",
  logo: "https://profile.landmarkgulf.com/logo.png",
  description: COMPANY.description,
  email: COMPANY.email,
  foundingDate: COMPANY.established,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Safat, Al Jubail 35514",
    addressLocality: "Al Jubail",
    addressCountry: "SA",
    postalCode: "35514",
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
        <Stats />
        <CeoMessage />
        <ClientLogos />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
