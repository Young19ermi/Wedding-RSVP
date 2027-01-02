import Image from "next/image";
import { memo } from "react";
import { gallery } from "../wedding/data";
import type { Translation } from "../wedding/types";

type Props = {
  isAmharic: boolean;
  t: Translation;
  onSelect: (index: number) => void;
};

function GallerySection({ isAmharic, t, onSelect }: Props) {
  return (
    <section className="gallery-section deferred-section" id="gallery">
      <p className="eyebrow">{t.galleryEyebrow}</p>
      <h2 className="section-title">{t.galleryTitle}</h2>
      <p className="gallery-description">{t.galleryDescription}</p>

      <div className="gallery-grid">
        {gallery.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className={`gallery-photo gallery-photo-${index + 1}`}
            onClick={() => onSelect(index)}
            aria-label={t.viewPhotoLabel(index + 1)}
          >
            <Image
              src={photo.src}
              alt={isAmharic ? `የትዝታ ፎቶ ${index + 1}` : photo.alt}
              fill
              sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw"
              loading="lazy"
              quality={78}
              onLoad={(event) => event.currentTarget.classList.add("loaded")}
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement?.classList.add("image-error");
              }}
            />
            <span className="gallery-hover">{t.viewPhoto}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default memo(GallerySection);
