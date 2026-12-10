import { ProfileExperience } from "@/components/landing/ProfileExperience";
import { COMPANY } from "@/components/landing/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  alternateName: COMPANY.arabicName,
  url: "https://profile.landmarkgulf.com",
  logo: "https://profile.landmarkgulf.com/logo.png",
  description: COMPANY.description,
  email: COMPANY.email,
  telephone: COMPANY.telephone,
  foundingDate: COMPANY.established,
  taxID: COMPANY.vatNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
    addressLocality: "Jubail",
    addressCountry: "SA",
    postalCode: "35712",
  },
  sameAs: [COMPANY.websiteUrl],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProfileExperience />
    </>
  );
}
