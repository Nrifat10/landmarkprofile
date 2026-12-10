"use client";

import { useRef, useCallback } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { PdfViewer, type PdfViewerHandle } from "./PdfViewer";
import { Services } from "./Services";
import { Credentials } from "./Credentials";
import { CeoMessage } from "./CeoMessage";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { MobileQuickBar } from "./MobileQuickBar";

export function ProfileExperience() {
  const viewerRef = useRef<PdfViewerHandle>(null);

  const handleJumpToPage = useCallback((page: number) => {
    viewerRef.current?.jumpToPage(page);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF8]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PdfViewer ref={viewerRef} />
        <Services onJumpToPage={handleJumpToPage} />
        <Credentials onJumpToPage={handleJumpToPage} />
        <CeoMessage onJumpToPage={handleJumpToPage} />
        <Contact />
      </main>
      <Footer />
      <MobileQuickBar />
    </div>
  );
}
