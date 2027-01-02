export type Language = "en" | "am";

export type Translation = {
  openingTop: string;
  openingEyebrow: string;
  openingInstruction: string;
  openInvitation: string;
  heroEyebrow: string;
  heroDescription: string;
  saveDate: string;
  date: string;
  location: string;
  discover: string;
  bottomNote: string;
  welcomeEyebrow: string;
  welcomeTitle: string;
  welcomeMessage: string;
  verseTitle: string;
  verseReference: string;
  countdownEyebrow: string;
  countdownTitle: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  galleryEyebrow: string;
  galleryTitle: string;
  galleryDescription: string;
  viewPhoto: string;
  viewPhotoLabel: (number: number) => string;
  programEyebrow: string;
  programTitle: string;
  programIntro: string;
  calendarEyebrow: string;
  calendarTitle: string;
  calendarDate: string;
  calendarButton: string;
  calendarDetails: string;
  closingEyebrow: string;
  closingTitle: string;
  closingThanks: string;
  closePhoto: string;
  previousPhoto: string;
  nextPhoto: string;
  muteMusic: string;
  playMusic: string;
  musicUnavailable: string;
};

export type GalleryPhoto = {
  src: string;
  alt: string;
};

export type WeddingEvent = {
  time: string;
  en: string;
  am: string;
  descriptionEn: string;
  descriptionAm: string;
};
