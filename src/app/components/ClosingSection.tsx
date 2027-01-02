import type { Translation } from "../wedding/types";

export default function ClosingSection({
  isAmharic,
  t,
}: {
  isAmharic: boolean;
  t: Translation;
}) {
  return (
    <section className="closing-section deferred-section">
      <span className="closing-flower">❧</span>
      <p className="eyebrow">{t.closingEyebrow}</p>
      <h2 className="closing-title">{t.closingTitle}</h2>

      <img
        className="closing-rings"
        src="https://media.istockphoto.com/id/1426222506/photo/golden-wedding-rings.jpg?s=612x612&w=0&k=20&c=6iNx6sEwp1ajwx8zMTiwsqAyDWin_ICDxeAx4IA5y5s="
        alt={isAmharic ? "የሰርግ ቀለበቶች" : "Wedding rings"}
        width="612"
        height="612"
        loading="lazy"
        decoding="async"
      />

      <p className="closing-names">
        {isAmharic ? "ካሌብ" : "Kaleb"} <span>&amp;</span>{" "}
        {isAmharic ? "ሴማዊት" : "Semawit"}
      </p>
      <p className="closing-thanks">{t.closingThanks}</p>
      <div className="closing-divider">✧ ───── ✧</div>
      <p className="eyebrow">{t.calendarEyebrow}</p>

      <div className="developer-credit">
        Designed by{" "}
        <strong>Jeremey</strong>
        {" | "}
        <a
          href="https://t.me/elevatetechnologies"
          target="_blank"
          rel="noopener noreferrer"
        >
          Elevate Technologies
        </a>
      </div>
    </section>
  );
}
