import { useRef, useState } from "react";
import { photos } from "./content";
import { translations, type Language } from "./i18n";

const rows = [photos.slice(0, 2), photos.slice(2, 5), photos.slice(5)];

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
      {rows.map((row) => (
        <div key={row[0].src} className="photos">
          {row.map((photo) => (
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
                setCurrent(photos.indexOf(photo));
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
