import { useRef, useState } from "react";
import { photos } from "./content";

const rows = [photos.slice(0, 2), photos.slice(2, 5), photos.slice(5)];

export default function Gallery() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  function move(step: number) {
    setCurrent((index) => (index + step + photos.length) % photos.length);
  }
  return (
    <section id="gallery">
      <dialog
        ref={viewer}
        aria-label="Gallery viewer"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <button
          className="close"
          aria-label="Close image"
          onClick={() => viewer.current?.close()}
        >
          ×
        </button>
        <img
          src={photos[current].src}
          alt={photos[current].alt}
          loading="lazy"
        />
        <div className="controls">
          <button aria-label="Previous image" onClick={() => move(-1)}>
            ←
          </button>
          <output>
            {current + 1} / {photos.length}
          </output>
          <button aria-label="Next image" onClick={() => move(1)}>
            →
          </button>
        </div>
      </dialog>
      <p className="tag">Armadillo Music</p>
      <h2>
        Behind the <em>decks.</em>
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
              <img {...photo} loading="lazy" />
            </a>
          ))}
        </div>
      ))}
    </section>
  );
}
