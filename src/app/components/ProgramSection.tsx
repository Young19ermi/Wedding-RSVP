import { events } from "../wedding/data";
import type { Translation } from "../wedding/types";

export default function ProgramSection({
  isAmharic,
  t,
}: {
  isAmharic: boolean;
  t: Translation;
}) {
  return (
    <section className="program-section deferred-section">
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
  );
}
