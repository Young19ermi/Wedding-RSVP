"use client";

import { memo, useEffect, useState } from "react";
import type { Translation } from "../wedding/types";
import { weddingDate } from "../wedding/data";
function CountdownTimer({ t }: { t: Translation }) {
  const [remaining, setRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const difference = Math.max(0, weddingDate.getTime() - Date.now());
      setRemaining({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const values = [
    [t.days, remaining.days],
    [t.hours, remaining.hours],
    [t.minutes, remaining.minutes],
    [t.seconds, remaining.seconds],
  ] as const;

  return (
    <div className="countdown-grid">
      {values.map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

const MemoizedCountdownTimer = memo(CountdownTimer);

export default function CountdownSection({ t }: { t: Translation }) {
  return (
    <section className="countdown-section deferred-section">
      <p className="eyebrow">{t.countdownEyebrow}</p>
      <h2 className="section-title">{t.countdownTitle}</h2>
      <MemoizedCountdownTimer t={t} />
    </section>
  );
}
