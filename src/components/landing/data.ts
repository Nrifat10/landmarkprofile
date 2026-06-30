/**
 * Landmark Inter Gulf LLC — central company data
 * Sourced from the official company profile PDF.
 */

export const COMPANY = {
  name: "Landmark Inter Gulf LLC",
  tagline: "Construction • Industrial Services • Manpower Supply",
  description:
    "Trusted partner delivering construction, manpower, maintenance, industrial support and project solutions across Saudi Arabia.",
  website: "www.landmarkgulf.com",
  websiteUrl: "https://www.landmarkgulf.com",
  email: "info@landmarkgulf.com",
  phone: "+966 55 528 5235",
  phoneHref: "tel:+966555285235",
  whatsapp: "+966 55 528 5235",
  whatsappHref: "https://wa.me/966555285235",
  address: {
    line1: "Al Khobar, Eastern Province",
    line2: "Kingdom of Saudi Arabia",
    full: "Al Khobar, Eastern Province, Kingdom of Saudi Arabia",
  },
  ceo: "Kazi Nazmul",
  pdfPath: "/profiles/landmark-company-profile.pdf",
  domain: "profile.landmarkgulf.com",
  established: "2017",
} as const;

export const SERVICES = [
  {
    title: "Construction",
    description:
      "End-to-end civil, structural and electro-mechanical construction delivered on schedule, on budget and to international standards.",
    icon: "building",
  },
  {
    title: "Manpower Supply",
    description:
      "Skilled, semi-skilled and unskilled workforce across all industrial and commercial sectors — rigorously screened and certified.",
    icon: "users",
  },
  {
    title: "Industrial Maintenance",
    description:
      "Planned and preventive maintenance for plants, facilities and infrastructure ensuring maximum uptime and safety compliance.",
    icon: "wrench",
  },
  {
    title: "Equipment Rental",
    description:
      "Modern, well-maintained earthmoving, lifting, access and power equipment on flexible daily, weekly or long-term rental.",
    icon: "crane",
  },
  {
    title: "Industrial Support",
    description:
      "Specialised technical solutions and manpower for oil & gas, petrochemical and energy projects across the Kingdom.",
    icon: "factory",
  },
  {
    title: "Project Management",
    description:
      "Professional planning, scheduling, estimation and quality control that drive complex projects to successful completion.",
    icon: "clipboard",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Team",
    description:
      "Highly skilled professionals with vast industry experience across construction, oil & gas and industrial sectors.",
    icon: "award",
  },
  {
    title: "Quality Assurance",
    description:
      "Strict quality control and full compliance with international standards on every single project we deliver.",
    icon: "badge-check",
  },
  {
    title: "Safety First",
    description:
      "Zero-compromise safety culture protecting our people, partners and the communities we work in.",
    icon: "shield",
  },
  {
    title: "Reliable Delivery",
    description:
      "On-time project completion with efficiency, transparency and consistent performance you can count on.",
    icon: "truck",
  },
  {
    title: "Professional Management",
    description:
      "Dedicated leadership committed to integrity, transparency and sustainable long-term partnerships.",
    icon: "briefcase",
  },
] as const;

export const STATS = [
  { value: 8, suffix: "+", label: "Years of Experience", sub: "Since 2017" },
  { value: 16, suffix: "+", label: "Projects Completed", sub: "Ongoing & delivered" },
  { value: 35, suffix: "+", label: "Satisfied Clients", sub: "Across the Kingdom" },
  { value: 5000, suffix: "+", label: "Skilled Workforce", sub: "Deployed nationwide" },
] as const;

export const CLIENTS = [
  "SINOPEC Engineering",
  "Hyundai E&C",
  "Hyundai Livart",
  "Gusan Arabia LLC",
  "SEPCO Arabia",
  "Sinohydro",
  "L&T Arabia LLC",
  "Midong E&C",
  "Hyundai E&C – Daisun",
] as const;
