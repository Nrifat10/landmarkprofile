"use client";

import { useEffect, useState } from "react";
import { BookOpen, Download, Phone, UserPlus } from "lucide-react";
import { COMPANY } from "./data";
import { downloadVCard } from "@/lib/vcard";
import { toast } from "@/hooks/use-toast";

export function MobileQuickBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const profileSection = document.getElementById("profile");
      if (!profileSection) {
        setVisible(window.scrollY > 560);
        return;
      }
      const rect = profileSection.getBoundingClientRect();
      // Only show once the user scrolls past the Smart PDF Viewer so it never covers viewer controls
      setVisible(rect.bottom < window.innerHeight * 0.55);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!visible) return null;

  const handleSave = () => {
    downloadVCard();
    toast({
      title: "Contact card downloaded",
      description: "Landmark Inter Gulf Co. LLC (.vcf) saved.",
    });
  };

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden pb-safe">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl border border-navy/10 bg-white/95 p-1.5 shadow-[0_10px_30px_-8px_rgba(9,27,52,0.28)] backdrop-blur-md">
        <a
          href="#profile"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-navy transition-colors active:bg-slate-100"
        >
          <BookOpen className="h-4 w-4 text-gold" />
          Profile
        </a>
        <a
          href={COMPANY.pdfPath}
          download={COMPANY.pdfDownloadName}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-navy transition-colors active:bg-slate-100"
        >
          <Download className="h-4 w-4 text-gold" />
          Download
        </a>
        <a
          href={COMPANY.telephoneHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold text-navy transition-colors active:bg-slate-100"
        >
          <Phone className="h-4 w-4 text-gold" />
          Call
        </a>
        <button
          type="button"
          onClick={handleSave}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-navy py-2 text-[10px] font-semibold text-white transition-colors active:bg-navy-700 cursor-pointer"
        >
          <UserPlus className="h-4 w-4 text-gold" />
          Save Card
        </button>
      </div>
    </div>
  );
}
