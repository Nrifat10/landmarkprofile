/**
 * Landmark Inter Gulf Co. LLC — central company data
 * Sourced directly from the official 13-page company profile PDF.
 */

export const COMPANY = {
  name: "Landmark Inter Gulf Co. LLC",
  legalName: "Landmark Inter Gulf Company",
  arabicName: "شركة لاندمارك إنتر جلف",
  legalForm: "Limited Liability Company (One Person)",
  headline: "Building Workforce. Delivering Strength.",
  tagline: "Manpower Solutions • Equipment Rental • Gas Station & Hospitality Services",
  description:
    "Saudi Aramco registered service provider delivering integrated Manpower Supply, Equipment Rental, Transport, Hospitality, Petrol Station, and Industrial Trading solutions across Saudi Arabia.",
  website: "www.landmarkgulf.com",
  websiteUrl: "https://www.landmarkgulf.com",
  email: "info@landmarkintergulf.com",
  telephone: "+966 13 358 6853",
  telephoneHref: "tel:+966133586853",
  aramcoVendorNo: "10121905",
  unifiedNo: "7035552145",
  crNumber: "2050207310",
  crIssued: "14 January 2025",
  vatNumber: "312785727600003",
  misaNumber: "122194606350741",
  capital: "SAR 30,000,000",
  address: {
    short: "Al Suwedhi Business Centre, Al Wahah, Jubail",
    line1: "Al Suwedhi Business Centre, Office 103, 1st Floor",
    line2: "Building 5526, 4th Street, Al Wahah, P.O. Box 35712",
    city: "Jubail, Kingdom of Saudi Arabia",
    full: "Al Suwedhi Business Centre, Office 103, 1st Floor, Building 5526, 4th Street, Al Wahah, P.O. Box 35712, Jubail, Saudi Arabia",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Al+Suwedhi+Business+Centre+Al+Wahah+Jubail+Saudi+Arabia",
    mapsEmbed:
      "https://www.google.com/maps?q=Al+Wahah+Jubail+35712+Saudi+Arabia&z=13&output=embed",
  },
  ceo: "Kazi Nazmul",
  ceoTitle: "Chief Executive Officer",
  logoPath: "/logo.png",
  logoLightPath: "/logo-light.png",
  pdfPath: "/profiles/landmark-company-profile.pdf",
  pdfDownloadName: "Landmark-Inter-Gulf-Company-Profile.pdf",
  pdfPages: 13,
  pdfSizeLabel: "6.8 MB",
  domain: "profile.landmarkgulf.com",
  established: "2017",
} as const;

export interface PdfChapter {
  page: number;
  label: string;
  shortLabel: string;
  category: string;
}

export const PDF_CHAPTERS: readonly PdfChapter[] = [
  { page: 1, label: "Cover & Aramco Vendor ID", shortLabel: "Cover", category: "Overview" },
  { page: 2, label: "Who We Are & Services Overview", shortLabel: "Who We Are", category: "Overview" },
  { page: 3, label: "Vision, Mission & Core Values", shortLabel: "Vision", category: "Overview" },
  { page: 4, label: "Business Ethics & Compliance", shortLabel: "Ethics", category: "Overview" },
  { page: 5, label: "Project-Based Manpower Solutions", shortLabel: "Manpower", category: "Services" },
  { page: 6, label: "Equipment Rental Fleet", shortLabel: "Equipment", category: "Services" },
  { page: 7, label: "Car Rental & Transport", shortLabel: "Transport", category: "Services" },
  { page: 8, label: "Hospitality Services", shortLabel: "Hospitality", category: "Services" },
  { page: 9, label: "Petrol Station Manpower Services", shortLabel: "Petrol Stations", category: "Services" },
  { page: 10, label: "Industrial Trading", shortLabel: "Trading", category: "Services" },
  { page: 11, label: "Project Experience & Deployment Record", shortLabel: "Projects", category: "Track Record" },
  { page: 12, label: "Company Registration & Legal Info", shortLabel: "Legal & Aramco", category: "Credentials" },
  { page: 13, label: "CEO Message & Contact", shortLabel: "CEO & Contact", category: "Leadership" },
] as const;

export const KEY_METRICS = [
  { value: "4,500+", label: "Skilled Manpower", sub: "Deployed nationwide" },
  { value: "100+", label: "Equipment Fleet", sub: "Modern & maintained" },
  { value: "16+", label: "Major Projects", sub: "EPC & industrial" },
  { value: "35+", label: "Active Clients", sub: "Across Saudi Arabia" },
] as const;

export const SERVICES = [
  {
    title: "Manpower Supply",
    description:
      "Electro-mechanical specialists, Aramco-certified operators, QA/QC engineers, TUV riggers, scaffolders, and civil workforce.",
    highlights: ["Aramco-Certified Operators", "QA/QC & Supervisors", "TUV Riggers & Welders"],
    icon: "users",
    pdfPage: 5,
  },
  {
    title: "Equipment Rental",
    description:
      "Well-maintained earthmoving, lifting cranes, scissor & boom lifts, generators, compressors, and low-bed trailers on flexible plans.",
    highlights: ["Excavators & Cranes", "Access & Power Units", "24/7 On-Site Support"],
    icon: "crane",
    pdfPage: 6,
  },
  {
    title: "Car Rental & Transport",
    description:
      "Reliable corporate sedans, SUVs, pickups, 15–55 seater staff buses, flatbed trailers, plus water and diesel tankers.",
    highlights: ["Sedans, SUVs & Pickups", "15–55 Seater Buses", "Trailers & Tankers"],
    icon: "truck",
    pdfPage: 7,
  },
  {
    title: "Hospitality Services",
    description:
      "Trained hotel and catering professionals including housekeeping, waiters, stewards, reception, kitchen helpers, and cleaning staff.",
    highlights: ["Hotel & Catering Staff", "Housekeeping & Front Desk", "Trained Professionals"],
    icon: "utensils",
    pdfPage: 8,
  },
  {
    title: "Petrol Station Services",
    description:
      "24/7 verified fuel attendants, POS cashiers, site coordinators, car wash staff, and safety-compliant station maintenance crews.",
    highlights: ["Fuel Attendants & POS", "24/7 Shift Availability", "Safety Compliant"],
    icon: "fuel",
    pdfPage: 9,
  },
  {
    title: "Industrial Trading",
    description:
      "Comprehensive supply of PPE & safety gear, valves, pipes & fittings, electrical panels, chemicals, scaffolding, tools, and steel.",
    highlights: ["PPE & Safety Gear", "Valves, Pipes & Fittings", "Tools, Pumps & Steel"],
    icon: "package",
    pdfPage: 10,
  },
] as const;

export const REGISTRATION_ITEMS = [
  { label: "Saudi Aramco Vendor No.", value: "10121905", copyable: true, badge: "Service Provider" },
  { label: "Unified National Number", value: "7035552145", copyable: true },
  { label: "Commercial Registration (CR)", value: "2050207310", copyable: true, badge: "Active" },
  { label: "VAT Registration Number", value: "312785727600003", copyable: true },
  { label: "MISA Investment Registration", value: "122194606350741", copyable: true, badge: "Active" },
  { label: "Paid-up Capital", value: "SAR 30,000,000", copyable: false },
  { label: "GOSI & Chamber of Commerce", value: "Registered Member", copyable: false },
  { label: "Legal Form", value: "LLC (One Person)", copyable: false },
] as const;

export const COMPLIANCE_DOCUMENTS = [
  "Commercial Registration",
  "VAT Certificate",
  "GOSI Certificate",
  "Chamber of Commerce Certificate",
  "National Address Certificate",
  "MISA Investment Licence",
  "Saudi Aramco Approval Letter",
  "Bank IBAN Letter",
  "Organization Chart",
  "Anti-Bribery Policy",
  "Modern Slavery Policy",
  "Whistleblowing Policy",
] as const;

export const MAJOR_DEPLOYMENTS = [
  { client: "Hyundai E&C", sites: "Jafurah • Marjan • Amiral", period: "2019–Current" },
  { client: "Sinopec Engineering", sites: "Yanbu", period: "2017–2019" },
  { client: "L&T Arabia LLC", sites: "Jafurah • Jubail", period: "2023–Current" },
  { client: "Gusan Arabia LLC", sites: "Marjan • Amiral", period: "2021–2026" },
  { client: "Midong E&C", sites: "Jafurah", period: "2022–2026" },
  { client: "SEPCO Arabia & Sinohydro", sites: "Ras Al Khayer", period: "2021–2023" },
] as const;

export const CLIENTS = [
  { name: "Saudi Aramco", logo: "/clients/client-01.png" },
  { name: "SABIC", logo: "/clients/client-02.png" },
  { name: "Saline Water Conversion", logo: "/clients/client-03.png" },
  { name: "Marafiq", logo: "/clients/client-04.png" },
  { name: "BFIM Trading", logo: "/clients/client-05.png" },
  { name: "NHME Group", logo: "/clients/client-06.png" },
  { name: "Saudi Electricity", logo: "/clients/client-07.png" },
  { name: "Kingdom of Saudi Arabia", logo: "/clients/client-08.png" },
  { name: "Amaala", logo: "/clients/client-09.png" },
  { name: "Red Sea Global", logo: "/clients/client-10.png" },
  { name: "Doosan", logo: "/clients/client-11.png" },
  { name: "Hanwha", logo: "/clients/client-12.png" },
  { name: "Samsung C&T", logo: "/clients/client-13.png" },
  { name: "SASREF", logo: "/clients/client-14.png" },
  { name: "SEPCO", logo: "/clients/client-15.png" },
  { name: "Sinohydro", logo: "/clients/client-16.png" },
  { name: "Sipchem", logo: "/clients/client-17.png" },
  { name: "SK E&C", logo: "/clients/client-18.png" },
  { name: "TIEJUN", logo: "/clients/client-19.png" },
  { name: "Wison", logo: "/clients/client-20.png" },
  { name: "Tecnimont", logo: "/clients/client-21.png" },
  { name: "Petro Rabigh", logo: "/clients/client-22.png" },
  { name: "Archirodon", logo: "/clients/client-23.png" },
  { name: "Samsung Engineering", logo: "/clients/client-24.png" },
  { name: "SINOPEC", logo: "/clients/client-25.png" },
] as const;
