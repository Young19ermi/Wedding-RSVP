import type { Translation } from "../wedding/types";

export default function CalendarSection({ t }: { t: Translation }) {
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Kaleb & Semawit Wedding",
  )}&dates=20270110T070000Z/20270110T150000Z&details=${encodeURIComponent(
    t.calendarDetails,
  )}`;

  return (
    <section className="calendar-section deferred-section">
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
  );
}
