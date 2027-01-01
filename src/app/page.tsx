"use client";

import { useEffect, useRef, useState } from "react";

const weddingDate = new Date("2027-01-10T10:00:00");

// Temporary Christian background music
const MUSIC_URL = "/audio/song.m4a";
const gallery = [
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
  // { src: "/images/webp/image16.webp", alt: "A special moment" },
  // { src: "/images/webp/image17.webp", alt: "A special moment" },
];

const events = [
  {
    time: "09:00 AM",
    en: "Guest Arrival",
    am: "የእንግዶች አቀባበል",
    descriptionEn: "Welcome and reception.",
    descriptionAm: "እንግዶቻችንን በደስታ መቀበል።",
  },
  {
    time: "10:00 AM",
    en: "Wedding Ceremony",
    am: "የጋብቻ ሥነ ሥርዓት",
    descriptionEn: "The beginning of our forever.",
    descriptionAm: "የዘላለም አንድነታችን መጀመሪያ።",
  },
  {
    time: "12:00 PM",
    en: "Celebration & Reception",
    am: "የደስታ በዓል",
    descriptionEn: "Food, music and celebration.",
    descriptionAm: "ምግብ፣ ሙዚቃ እና የደስታ በዓል።",
  },
  {
    time: "02:00 PM",
    en: "Photography",
    am: "የፎቶ ጊዜ",
    descriptionEn: "Memories with family and friends.",
    descriptionAm: "ከቤተሰብና ከጓደኞቻችን ጋር ትዝታዎችን ማስቀመጥ።",
  },
];

const translations = {
  en: {
    openingTop: "THE WEDDING INVITATION",
    openingEyebrow: "A SPECIAL INVITATION",
    openingInstruction: "Open to discover our celebration",
    openInvitation: "Open wedding invitation",
    heroEyebrow: "BY THE GRACE OF GOD AND WITH LOVE",
    heroDescription:
      "Together with our families, we invite you to celebrate the beginning of our forever.",
    saveDate: "SAVE THE DATE",
    date: "SUNDAY, JANUARY 10, 2027",
    location: "Bride's Family Home",
    discover: "DISCOVER OUR STORY",
    bottomNote: "WITH LOVE, KALEB & SEMAWIT",
    welcomeEyebrow: "A DAY TO REMEMBER",
    welcomeTitle: "With Joy in Our Hearts",
    welcomeMessage:
      "We are delighted to invite you to share in a beautiful new chapter of our lives, built on love, faith and togetherness.",
    verseTitle: '"Above all, love each other deeply."',
    verseReference: "1 PETER 4:8",
    countdownEyebrow: "COUNTING DOWN TO FOREVER",
    countdownTitle: "The Big Day",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    galleryEyebrow: "OUR BEAUTIFUL MOMENTS",
    galleryTitle: "A Glimpse of Us",
    galleryDescription:
      "Every picture tells a story. Here are some of our favorite moments.",
    viewPhoto: "VIEW PHOTO",
    viewPhotoLabel: (number: number) => `View photograph ${number}`,
    programEyebrow: "JOIN OUR CELEBRATION",
    programTitle: "Wedding Day Schedule",
    programIntro:
      "A beautiful day filled with love, blessings and unforgettable memories.",
    calendarEyebrow: "JANUARY 10, 2027",
    calendarTitle: "Save Our Special Day",
    calendarDate: "Sunday · January 10 · 2027",
    calendarButton: "ADD TO GOOGLE CALENDAR",
    calendarDetails: "Join us to celebrate the wedding of Kaleb and Semawit.",
    closingEyebrow: "WITH LOVE AND GRATITUDE",
    closingTitle: "We Can't Wait to Celebrate With You",
    closingThanks:
      "Thank you for being part of our story. Your presence will make our day even more special.",
    closePhoto: "Close photo",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    muteMusic: "Mute music",
    playMusic: "Play music",
    musicUnavailable: "Music unavailable",
  },
  am: {
    openingTop: "የሰርግ ግብዣ",
    openingEyebrow: "ልዩ የግብዣ ጥሪ",
    openingInstruction: "ግብዣችንን ለማየት ይክፈቱ",
    openInvitation: "የሰርግ ግብዣውን ይክፈቱ",
    heroEyebrow: "በእግዚአብሔር ጸጋ እና ፍቅር",
    heroDescription: "ከቤተሰቦቻችን ጋር የዘላለም ፍቅራችንን መጀመሪያ እንድታከብሩ በደስታ እንጋብዛችኋለን።",
    saveDate: "ቀኑን ይያዙ",
    date: "እሑድ፣ ጥር 2፣ 2019",
    location: "የሙሽራዋ ቤተሰብ መኖሪያ",
    discover: "የፍቅራችንን ታሪክ ይመልከቱ",
    bottomNote: "በፍቅር፣ ካሌብ እና ሰማዊት",
    welcomeEyebrow: "የማይረሳ ቀን",
    welcomeTitle: "እንኳን ደህና መጡ",
    welcomeMessage:
      "በፍቅር፣ በእምነት እና በአንድነት የሚጀምረውን አዲስ ሕይወታችንን ከእናንተ ጋር ለማክበር በደስታ እንጋብዛችኋለን።",
    verseTitle: "ከሁሉ በላይ እርስ በርሳችሁ ጥልቅ ፍቅር ይኑራችሁ።",
    verseReference: "1 ጴጥሮስ 4፥8",
    countdownEyebrow: "ወደ ዘላለም አንድነታችን የሚያደርሰን ቆጠራ",
    countdownTitle: "ታላቁ ቀን",
    days: "ቀናት",
    hours: "ሰዓታት",
    minutes: "ደቂቃዎች",
    seconds: "ሰከንዶች",
    galleryEyebrow: "ውብ ትዝታዎቻችን",
    galleryTitle: "ከእኛ ትዝታዎች",
    galleryDescription: "እያንዳንዱ ፎቶ የራሱን ታሪክ ይነግራል። ከምንወዳቸው ትዝታዎች ጥቂቶቹን ይመልከቱ።",
    viewPhoto: "ፎቶውን ይመልከቱ",
    viewPhotoLabel: (number: number) => `ፎቶ ${number}ን ይመልከቱ`,
    programEyebrow: "በደስታችን ይቀላቀሉን",
    programTitle: "የሰርጋችን የቀን መርሃ ግብር",
    programIntro: "በፍቅር፣ በበረከት እና በማይረሱ ትዝታዎች የተሞላ ውብ ቀን።",
    calendarEyebrow: "ጥር 2፣ 2019",
    calendarTitle: "ልዩ ቀናችንን ይያዙ",
    calendarDate: "እሑድ · ጥር 2 · 2019",
    calendarButton: "ወደ GOOGLE CALENDAR ያክሉ",
    calendarDetails: "የካሌብና የሰማዊትን ሰርግ እንድታከብሩ እንጋብዛችኋለን።",
    closingEyebrow: "በፍቅር እና በምስጋና",
    closingTitle: "ከእናንተ ጋር ለማክበር በጉጉት እንጠብቃለን",
    closingThanks:
      "የታሪካችን አካል ስለሆናችሁ እናመሰግናለን። በዚህ ቀን መገኘታችሁ ደስታችንን ይበልጥ ያሳምረዋል።",
    closePhoto: "ፎቶውን ዝጋ",
    previousPhoto: "ያለፈው ፎቶ",
    nextPhoto: "ቀጣዩ ፎቶ",
    muteMusic: "ሙዚቃውን ዝጋ",
    playMusic: "ሙዚቃውን አጫውት",
    musicUnavailable: "ሙዚቃው አልተገኘም",
  },
};

function formatWeddingDate(language: "en" | "am") {
  return new Intl.DateTimeFormat(
    language === "am" ? "am-ET-u-ca-ethiopic" : "en-US",
    { dateStyle: "full" },
  ).format(weddingDate);
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [language, setLanguage] = useState<"en" | "am">("en");

  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  // Music state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [musicError, setMusicError] = useState(false);

  const isAmharic = language === "am";
  const t = translations[language];

  // Start music when the visitor opens the invitation
  const handleOpenInvitation = async () => {
    setOpened(true);

    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.25;
    audio.muted = false;

    try {
      await audio.play();

      setMusicPlaying(true);
      setMusicMuted(false);
      setMusicError(false);
    } catch (error) {
      console.warn("Music playback could not start:", error);
      setMusicPlaying(false);
    }
  };

  // Mute, unmute, or start the music
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio || musicError) return;

    if (audio.paused) {
      audio.volume = 0.25;
      audio.muted = false;

      try {
        await audio.play();

        setMusicPlaying(true);
        setMusicMuted(false);
        setMusicError(false);
      } catch (error) {
        console.warn("Unable to play music:", error);
        setMusicPlaying(false);
      }

      return;
    }

    audio.muted = !audio.muted;
    setMusicMuted(audio.muted);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const updateCountdown = () => {
      const difference = Math.max(0, weddingDate.getTime() - Date.now());

      setCountdown({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activePhoto === null) return;

    const previousOverflow = document.body.style.overflow;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }

      if (event.key === "ArrowRight") {
        setActivePhoto((current) =>
          current === null ? null : (current + 1) % gallery.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActivePhoto((current) =>
          current === null
            ? null
            : (current - 1 + gallery.length) % gallery.length,
        );
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [activePhoto]);

  // Stop music when the page is closed or navigated away from
  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      audio?.pause();
    };
  }, []);

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Kaleb & Semawit Wedding",
  )}&dates=20270110T070000Z/20270110T150000Z&details=${encodeURIComponent(
    t.calendarDetails,
  )}`;

  return (
    <main className={isAmharic ? "amharic-mode" : ""}>
      {/* BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlay={() => {
          setMusicPlaying(true);
          setMusicError(false);
        }}
        onPause={() => setMusicPlaying(false)}
        onVolumeChange={(event) => {
          setMusicMuted(event.currentTarget.muted);
        }}
        onError={() => {
          setMusicError(true);
          setMusicPlaying(false);
        }}
      >
        <source src={MUSIC_URL} type="audio/m4a" />
      </audio>

      {/* FLOATING MUSIC CONTROL */}
      {opened && (
        <button
          type="button"
          className={`music-toggle ${
            musicPlaying && !musicMuted ? "music-active" : ""
          }`}
          onClick={toggleMusic}
          aria-label={
            musicError
              ? t.musicUnavailable
              : musicPlaying && !musicMuted
                ? t.muteMusic
                : t.playMusic
          }
          title={
            musicError
              ? t.musicUnavailable
              : musicPlaying && !musicMuted
                ? t.muteMusic
                : t.playMusic
          }
          disabled={musicError}
        >
          <span className="music-icon" aria-hidden="true">
            {musicPlaying && !musicMuted ? "♫" : "♪"}
          </span>

          <span className="music-toggle-label">
            {musicError
              ? t.musicUnavailable
              : musicPlaying && !musicMuted
                ? t.muteMusic
                : t.playMusic}
          </span>
        </button>
      )}

      {/* OPENING INVITATION */}
      {!opened && (
        <section className="opening-screen">
          <div className="opening-frame">
            <div className="opening-topline">
              <span>{t.openingTop}</span>
              <span>2027</span>
            </div>

            <button
              className="envelope"
              onClick={handleOpenInvitation}
              aria-label={t.openInvitation}
            >
              <div className="envelope-back" />
              <div className="envelope-front">
                <div className="envelope-fold envelope-fold-left" />
                <div className="envelope-fold envelope-fold-right" />
                <div className="envelope-fold envelope-fold-bottom" />
              </div>
              <div className="envelope-flap" />
              <div className="wax-seal">
                <span>K & S</span>
              </div>
            </button>

            <div className="opening-instruction">
              <p className="eyebrow">{t.openingEyebrow}</p>
              <span>{t.openingInstruction}</span>
            </div>

            <div className="opening-bottomline">
              K <span>&</span> S
            </div>
          </div>
        </section>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />

        <div className="language-switcher">
          <button
            className={!isAmharic ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={!isAmharic}
          >
            EN
          </button>

          <span />

          <button
            className={isAmharic ? "active" : ""}
            onClick={() => setLanguage("am")}
            aria-pressed={isAmharic}
          >
            አማ
          </button>
        </div>

        <div className="hero-content">
          <p className="eyebrow">{t.heroEyebrow}</p>

          <div
            className={`couple-names ${opened ? "names-animate" : ""}`}
            aria-label="Kaleb and Semawit"
          >
            <span className="name-first">ካሌብ</span>
            <span className="name-ampersand">&</span>
            <span className="name-second">ሰማዊት</span>
          </div>

          <div className="hero-rule">
            <span />
            <span className="rule-diamond"></span>
            <span />
          </div>

          <h3 className="hero-description">{t.heroDescription}</h3>

          <div className="hero-save-date">
            <p className="eyebrow">{t.saveDate}</p>
            <h2 className="date-heading">{formatWeddingDate(language)}</h2>
            {/* <p className="hero-location">◉ &nbsp; {t.location}</p> */}
          </div>

          <a className="scroll-link" href="#welcome">
            {t.discover}
            {/* <span>↓</span> */}
          </a>
        </div>

        <p className="hero-bottom-note">{t.bottomNote}</p>
      </section>

      {/* WELCOME */}
      <section className="welcome-section" id="welcome">
        <p className="eyebrow">{t.welcomeEyebrow}</p>

        <h2 className="section-title">{t.welcomeTitle}</h2>

        <img
          className="wedding-rings"
          src="/images/webp/wedding-rings.webp"
          alt={
            isAmharic ? "የሰርግ ቀለበቶች ፎቶ" : "A photograph of two wedding rings"
          }
          loading="lazy"
          decoding="async"
        />

        <p className="welcome-message">{t.welcomeMessage}</p>

        <div className="scripture-card">
          <span className="scripture-ornament">“</span>

          {isAmharic ? (
            <>
              <h3 className="amharic-text">አስቴር 6:11 NASV</h3>

              <p className="scripture-amharic amharic-text">
                [11] ስለዚህ ሐማ ልብሱንና ፈረሱን ወስዶ መርዶክዮስን አለበሰው፤ በዋና ዋና መንገዶች ላይ
                እየመራም፣ <strong>“ንጉሥ ሊያከብረው ለሚወድደው ሰው ይህ ተደርጎለታል”</strong> እያለ
                በፊቱ ያውጅ ነበር።
              </p>
            </>
          ) : (
            <>
              <h3 className="amharic-text">አስቴር 6:11 NASV</h3>

              <p className="scripture-amharic amharic-text">
                [11] ስለዚህ ሐማ ልብሱንና ፈረሱን ወስዶ መርዶክዮስን አለበሰው፤ በዋና ዋና መንገዶች ላይ
                እየመራም፣ <strong>“ንጉሥ ሊያከብረው ለሚወድደው ሰው ይህ ተደርጎለታል”</strong> እያለ
                በፊቱ ያውጅ ነበር።
              </p>
            </>
          )}
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="countdown-section">
        <p className="eyebrow">{t.countdownEyebrow}</p>
        <h2 className="section-title">{t.countdownTitle}</h2>

        <div className="countdown-grid">
          {[
            [t.days, countdown.days],
            [t.hours, countdown.hours],
            [t.minutes, countdown.minutes],
            [t.seconds, countdown.seconds],
          ].map(([label, value]) => (
            <div className="countdown-item" key={String(label)}>
              <strong>{String(value).padStart(2, "0")}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section" id="gallery">
        <p className="eyebrow">{t.galleryEyebrow}</p>
        <h2 className="section-title">{t.galleryTitle}</h2>
        <p className="gallery-description">{t.galleryDescription}</p>

        <div className="gallery-grid">
          {gallery.map((photo, index) => (
            <button
              key={photo.src}
              className={`gallery-photo gallery-photo-${index + 1}`}
              onClick={() => setActivePhoto(index)}
              aria-label={t.viewPhotoLabel(index + 1)}
            >
              <img
                src={photo.src}
                alt={isAmharic ? `የትዝታ ፎቶ ${index + 1}` : photo.alt}
                loading="lazy"
                decoding="async"
                onLoad={(event) => event.currentTarget.classList.add("loaded")}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.parentElement?.classList.add(
                    "image-error",
                  );
                }}
              />

              <span className="gallery-hover">{t.viewPhoto}</span>
            </button>
          ))}
        </div>
      </section>

      {/* PROGRAM */}
      <section className="program-section">
        <p className="eyebrow">{t.programEyebrow}</p>
        <h2 className="section-title">{t.programTitle}</h2>
        <p className="program-intro">{t.programIntro}</p>

        <div className="timeline">
          {events.map((event, index) => (
            <div className="timeline-item" key={event.time}>
              <div className="timeline-marker">
                <span>♡</span>
              </div>

              <div className="timeline-content">
                <span className="timeline-number">0{index + 1}</span>
                <p className="timeline-time">{event.time}</p>
                <h3>{isAmharic ? event.am : event.en}</h3>
                <p className="timeline-description">
                  {isAmharic ? event.descriptionAm : event.descriptionEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALENDAR */}
      <section className="calendar-section">
        <div>
          <p className="eyebrow">{t.calendarEyebrow}</p>
          <h2 className="section-title">{t.calendarTitle}</h2>
          <p>{t.calendarDate}</p>

          <a
            className="calendar-button"
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
          >
            {t.calendarButton}
          </a>
        </div>
      </section>

      {/* CLOSING */}
      <section className="closing-section">
        <span className="closing-flower">❧</span>

        <p className="eyebrow">{t.closingEyebrow}</p>

        <h2 className="closing-title">{t.closingTitle}</h2>

        <img
          className="closing-rings"
          src="https://media.istockphoto.com/id/1426222506/photo/golden-wedding-rings.jpg?s=612x612&w=0&k=20&c=6iNx6sEwp1ajwx8zMTiwsqAyDWin_ICDxeAx4IA5y5s="
          alt={isAmharic ? "የሰርግ ቀለበቶች" : "Wedding rings"}
          loading="lazy"
          decoding="async"
        />

        <p className="closing-names">
          {isAmharic ? "ካሌብ" : "Kaleb"} <span>&</span>{" "}
          {isAmharic ? "ሰማዊት" : "Semawit"}
        </p>

        <p className="closing-thanks">{t.closingThanks}</p>

        <div className="closing-divider">✧ ───── ✧</div>

        <p className="eyebrow">{t.calendarEyebrow}</p>
      </section>

      {/* PHOTO LIGHTBOX */}
      {activePhoto !== null && (
        <div
          className="photo-lightbox"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={isAmharic ? "የፎቶ መመልከቻ" : "Photo viewer"}
        >
          <button
            className="lightbox-close"
            onClick={() => setActivePhoto(null)}
            aria-label={t.closePhoto}
          >
            ×
          </button>

          <button
            className="lightbox-arrow lightbox-previous"
            onClick={(event) => {
              event.stopPropagation();
              setActivePhoto(
                (activePhoto - 1 + gallery.length) % gallery.length,
              );
            }}
            aria-label={t.previousPhoto}
          >
            ‹
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={gallery[activePhoto].src}
              alt={gallery[activePhoto].alt}
            />

            <p>
              {activePhoto + 1} / {gallery.length}
            </p>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              setActivePhoto((activePhoto + 1) % gallery.length);
            }}
            aria-label={t.nextPhoto}
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
