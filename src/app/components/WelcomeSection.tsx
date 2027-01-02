import type { Translation } from "../wedding/types";

type Props = {
  isAmharic: boolean;
  t: Translation;
};

export default function WelcomeSection({ isAmharic, t }: Props) {
  return (
    <section className="welcome-section deferred-section" id="welcome">
      <p className="eyebrow">{t.welcomeEyebrow}</p>
      <h2 className="section-title">{t.welcomeTitle}</h2>

      <img
        className="wedding-rings"
        src="/images/webp/wedding-rings.webp"
        alt={isAmharic ? "የሰርግ ቀለበቶች ፎቶ" : "A photograph of two wedding rings"}
        width="900"
        height="600"
        loading="lazy"
        decoding="async"
      />

      <p className="welcome-message">{t.welcomeMessage}</p>

      <div className="scripture-card">
        <span className="scripture-ornament">“</span>
        <h3 className="amharic-text">አስቴር 6:11 NASV</h3>
        <p className="scripture-amharic amharic-text">
          [11] ስለዚህ ሐማ ልብሱንና ፈረሱን ወስዶ መርዶክዮስን አለበሰው፤ በዋና ዋና መንገዶች ላይ እየመራም፣{" "}
          <strong>“ንጉሥ ሊያከብረው ለሚወድደው ሰው ይህ ተደርጎለታል”</strong> እያለ በፊቱ ያውጅ ነበር።
        </p>
      </div>
    </section>
  );
}
