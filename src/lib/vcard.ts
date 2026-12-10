import { COMPANY } from "@/components/landing/data";

/**
 * Generates and downloads a standard vCard (.vcf) contact file
 * so business card recipients can save Landmark Inter Gulf Co. LLC
 * straight into iOS or Android Contacts with a single tap.
 */
export function downloadVCard() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:Nazmul;Kazi;;;`,
    `FN:${COMPANY.ceo} — ${COMPANY.name}`,
    `ORG:${COMPANY.name}`,
    `TITLE:${COMPANY.ceoTitle}`,
    `TEL;TYPE=WORK,VOICE:${COMPANY.telephone}`,
    `EMAIL;TYPE=PREF,INTERNET:${COMPANY.email}`,
    `URL:${COMPANY.websiteUrl}`,
    `URL;TYPE=PROFILE:https://${COMPANY.domain}`,
    `ADR;TYPE=WORK:;;Al Suwedhi Business Centre\\, Office 103\\, 1st Floor\\, Bldg 5526\\, 4th St\\, Al Wahah;Jubail;;35712;Saudi Arabia`,
    `NOTE:Saudi Aramco Registered Vendor No. ${COMPANY.aramcoVendorNo} | CR: ${COMPANY.crNumber} | VAT: ${COMPANY.vatNumber} | Unified No: ${COMPANY.unifiedNo}`,
    "END:VCARD",
  ];

  const blob = new Blob([lines.join("\r\n")], {
    type: "text/vcard;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Landmark-Inter-Gulf-Co-LLC.vcf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
