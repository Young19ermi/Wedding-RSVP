"use client";

import { useEffect } from "react";
import { gallery } from "../wedding/data";
import type { Translation } from "../wedding/types";

type Props = {
  activePhoto: number | null;
  isAmharic: boolean;
  t: Translation;
  onClose: () => void;
  onChange: (index: number) => void;
};

export default function PhotoLightbox({
  activePhoto,
  isAmharic,
  t,
  onClose,
  onChange,
}: Props) {
  useEffect(() => {
    if (activePhoto === null) return;

    const oldOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight")
        onChange((activePhoto + 1) % gallery.length);
      if (event.key === "ArrowLeft")
        onChange((activePhoto - 1 + gallery.length) % gallery.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhoto, onChange, onClose]);

  if (activePhoto === null) return null;

  const photo = gallery[activePhoto];

  return (
    <div
      className="photo-lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isAmharic ? "የፎቶ መመልከቻ" : "Photo viewer"}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label={t.closePhoto}
      >
        ×
      </button>
      <button
        type="button"
        className="lightbox-arrow lightbox-previous"
        onClick={(event) => {
          event.stopPropagation();
          onChange((activePhoto - 1 + gallery.length) % gallery.length);
        }}
        aria-label={t.previousPhoto}
      >
        ‹
      </button>

      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={photo.src} alt={photo.alt} />
        <p>
          {activePhoto + 1} / {gallery.length}
        </p>
      </div>

      <button
        type="button"
        className="lightbox-arrow lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          onChange((activePhoto + 1) % gallery.length);
        }}
        aria-label={t.nextPhoto}
      >
        ›
      </button>
    </div>
  );
}
