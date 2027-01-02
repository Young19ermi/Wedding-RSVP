import type {
  Language,
  Translation,
} from "../wedding/types";
import { weddingDate } from "../wedding/data";

type Props = {
  language: Language;
  isAmharic: boolean;
  t: Translation;
  onLanguageChange: (language: Language) => void;
};

function formatWeddingDate(language: Language) {
  return new Intl.DateTimeFormat(
    language === "am" ? "am-ET-u-ca-ethiopic" : "en-US",
    { dateStyle: "full" },
  ).format(weddingDate);
}

export default function HeroSection({
  language,
  isAmharic,
  t,
  onLanguageChange,
}: Props) {
  return (
    <section className="hero">
      <div className="hero-overlay" />

      <div className="language-switcher">
        <button
          type="button"
          className={!isAmharic ? "active" : ""}
          onClick={() => onLanguageChange("en")}
          aria-pressed={!isAmharic}
        >
          EN
        </button>
        <span />
        <button
          type="button"
          className={isAmharic ? "active" : ""}
          onClick={() => onLanguageChange("am")}
          aria-pressed={isAmharic}
        >
          አማ
        </button>
      </div>

      <div className="hero-content">
        <p className="eyebrow">{t.heroEyebrow}</p>
        <div
          className="couple-names names-animate"
          aria-label="Kaleb and Semawit"
        >
          <span className="name-first">ካሌብ</span>
          <span className="name-ampersand">&amp;</span>
          <span className="name-second">ሴማዊት</span>
        </div>

        <div className="hero-rule">
          <span />
          <span className="rule-diamond" />
          <span />
        </div>

        <h3 className="hero-description">{t.heroDescription}</h3>

        <div className="hero-save-date">
          <p className="eyebrow">{t.saveDate}</p>
          <h2 className="date-heading">{formatWeddingDate(language)}</h2>
        </div>

        <a className="scroll-link" href="#welcome">
          {t.discover}
        </a>
      </div>

      <p className="hero-bottom-note">{t.bottomNote}</p>
    </section>
  );
}
