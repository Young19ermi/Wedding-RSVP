import type { GalleryPhoto, WeddingEvent } from "./types";

export const weddingDate = new Date("2027-01-10T10:00:00");

// Keep the audio file at: public/audio/song.m4a
export const MUSIC_URL = "/audio/song.m4a";

export const gallery: GalleryPhoto[] = [
  { src: "/images/webp/join.webp", alt: "Kaleb and Semawit together" },
  { src: "/images/webp/image1.webp", alt: "A special moment" },
  { src: "/images/webp/image2.webp", alt: "A special moment" },
  { src: "/images/webp/image3.webp", alt: "A beautiful memory" },
  { src: "/images/webp/image4.webp", alt: "A special moment" },
  { src: "/images/webp/image5.webp", alt: "A special moment" },
  { src: "/images/webp/image6.webp", alt: "A special moment" },
  { src: "/images/webp/image7.webp", alt: "A special moment" },
  { src: "/images/webp/image8.webp", alt: "A special moment" },
  { src: "/images/webp/image9.webp", alt: "A special moment" },
  { src: "/images/webp/image10.webp", alt: "A special moment" },
  { src: "/images/webp/image11.webp", alt: "A special moment" },
  { src: "/images/webp/image12.webp", alt: "A special moment" },
  { src: "/images/webp/image13.webp", alt: "A special moment" },
  { src: "/images/webp/image14.webp", alt: "A special moment" },
  { src: "/images/webp/image15.webp", alt: "A special moment" },
];

export const events: WeddingEvent[] = [
  {
    time: "4:00 ጠዋት (10:00 AM)",
    en: "Guest Arrival",
    am: "የእንግዶች አቀባበል",
    descriptionEn: "Warm welcome and seating at the church.",
    descriptionAm: "እንግዶቻችንን በቤተክርስቲያን በደስታ መቀበል።",
  },
  {
    time: "6:00 ጠዋት (12:00 AM)",
    en: "Covenant Ceremony",
    am: "የቃል ኪዳን ሥነ-ሥርዓት",
    descriptionEn: "Exchanging vows and prayer before God and family.",
    descriptionAm: "በእግዚአብሔርና በቤተሰብ ፊት የቃል ኪዳንና የጸሎት ሥነ-ሥርዓት።",
  },
  {
    time: "8:00 ቀን (2:00 PM)",
    en: "Reception & Fellowship",
    am: "የምሳ ግብዣና የምስጋና ጊዜ",
    descriptionEn: "Lunch, worship, and joyful celebration together.",
    descriptionAm: "የምሳ ግብዣ፣ የምስጋና መዝሙር እና የደስታ ጊዜ።",
  },
  {
    time: "10:00 ቀን (04:00 PM)",
    en: "Photography",
    am: "የፎቶ ፕሮግራም",
    descriptionEn: "Capturing memories with family and loved ones.",
    descriptionAm: "ከቤተሰብና ከወዳጆቻችን ጋር የትዝታ ፎቶ መነሳት።",
  },
];
