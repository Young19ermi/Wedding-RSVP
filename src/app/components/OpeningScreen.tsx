import type { Translation } from "../wedding/types";

type Props = {
  t: Translation;
  onOpen: () => void;
};

export default function OpeningScreen({ t, onOpen }: Props) {
  return (
    <section className="opening-screen">
      <div className="opening-frame">
        <div className="opening-topline">
          <span>{t.openingTop}</span>
          <span>2027</span>
        </div>

        <button
          type="button"
          className="envelope"
          onClick={onOpen}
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
            <span>K &amp; S</span>
          </div>
        </button>

        <div className="opening-instruction">
          <p className="eyebrow">{t.openingEyebrow}</p>
          <span>{t.openingInstruction}</span>
        </div>

        <div className="opening-bottomline">
          K <span>&amp;</span> S
        </div>
      </div>
    </section>
  );
}
