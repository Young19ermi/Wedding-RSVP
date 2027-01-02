"use client";

import { useCallback, useEffect, useState } from "react";
import OpeningScreen from "./components/OpeningScreen";
import MusicPlayer from "./components/MusicPlayer";
import HeroSection from "./components/HeroSection";
import WelcomeSection from "./components/WelcomeSection";
import CountdownSection from "./components/CountdownSection";
import GallerySection from "./components/GallerySection";
import PhotoLightbox from "./components/PhotoLightbox";
import ProgramSection from "./components/ProgramSection";
import CalendarSection from "./components/CalendarSection";
import ClosingSection from "./components/ClosingSection";
import { translations } from "./wedding/translations";
import type { Language } from "./wedding/types";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [language, setLanguage] = useState<Language>("am");
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const isAmharic = language === "am";
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleLanguageChange = (event: Event) => {
      const customEvent = event as CustomEvent<Language>;
      if (customEvent.detail === "en" || customEvent.detail === "am") {
        setLanguage(customEvent.detail);
      }
    };

    document.addEventListener("wedding-language", handleLanguageChange);
    return () =>
      document.removeEventListener("wedding-language", handleLanguageChange);
  }, []);

  const handleOpenInvitation = useCallback(() => {
    setOpened(true);
  }, []);

  const handlePhotoSelect = useCallback((index: number) => {
    setActivePhoto(index);
  }, []);

  const handlePhotoClose = useCallback(() => {
    setActivePhoto(null);
  }, []);

  const handlePhotoChange = useCallback((index: number) => {
    setActivePhoto(index);
  }, []);

  return (
    <main className={isAmharic ? "amharic-mode" : ""}>
      {!opened && <OpeningScreen t={t} onOpen={handleOpenInvitation} />}

      {opened && <MusicPlayer t={t} startPlaying={opened} />}

      <HeroSection
        language={language}
        isAmharic={isAmharic}
        t={t}
        onLanguageChange={setLanguage}
      />

      <WelcomeSection isAmharic={isAmharic} t={t} />
      <CountdownSection t={t} />
      <GallerySection
        isAmharic={isAmharic}
        t={t}
        onSelect={handlePhotoSelect}
      />
      <ProgramSection isAmharic={isAmharic} t={t} />
      <CalendarSection t={t} />
      <ClosingSection isAmharic={isAmharic} t={t} />

      <PhotoLightbox
        activePhoto={activePhoto}
        isAmharic={isAmharic}
        t={t}
        onClose={handlePhotoClose}
        onChange={handlePhotoChange}
      />
    </main>
  );
}
