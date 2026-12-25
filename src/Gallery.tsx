import { useRef, useState } from "react";
import { photos } from "./content";
import { translations, type Language } from "./i18n";

// Group landscape and portrait images so each row keeps its natural proportions.
const rows = [0, 3, 6, 8, 10, 12, 15].map((start, index, starts) => ({
  start,
  images: photos.slice(start, starts[index + 1]),
}));

export default function Gallery({ language }: { language: Language }) {
  const copy = translations[language].gallery;
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  function move(step: number) {
    setCurrent((index) => (index + step + photos.length) % photos.length);
  }
  return (
    <section id="gallery">
      <dialog
        ref={viewer}
        aria-label={copy.viewer}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <button
          className="close"
          aria-label={copy.close}
          onClick={() => viewer.current?.close()}
        >
          ×
        </button>
        <img
          src={photos[current].src}
          alt={photos[current].alt[language]}
          loading="lazy"
        />
        <div className="controls">
          <button aria-label={copy.previous} onClick={() => move(-1)}>
            ←
          </button>
          <output>
            {current + 1} / {photos.length}
          </output>
          <button aria-label={copy.next} onClick={() => move(1)}>
            →
          </button>
        </div>
      </dialog>
      <p className="tag">Armadillo Music</p>
      <h2>
        {copy.heading} <em>{copy.emphasis}</em>
      </h2>
      {rows.map(({ start, images }) => (
        <div key={start} className="photos">
          {images.map((photo, index) => (
            <a
              key={photo.src}
              href={photo.src}
              style={{ flex: photo.width / photo.height }}
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                setCurrent(start + index);
                viewer.current?.showModal();
              }}
            >
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt[language]}
                loading="lazy"
              />
            </a>
          ))}
        </div>
      ))}
    </section>
  );
}
