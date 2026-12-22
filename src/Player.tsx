import { useSpotify } from "./spotify";
import Turntable from "./Turntable";
import { tracks } from "./tracks";
import { translations, type Language } from "./i18n";

function clock(seconds: number) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}

export default function Player({ language }: { language: Language }) {
  const copy = translations[language].music;
  const {
    selected,
    selectSong,
    toggle,
    seek,
    status,
    container,
    playing,
    elapsed,
    duration,
  } = useSpotify();
  const track = tracks[selected];

  return (
    <>
      <section id="music" className="split">
        <div>
          <p className="tag">{copy.tag}</p>
          <h2>
            {copy.heading} <em>{copy.emphasis}</em>
          </h2>
          <div
            id="playlist"
            className={playing ? "playing" : ""}
            role="group"
            aria-label={copy.chooseTrack}
          >
            {tracks.map((song, index) => (
              <button
                key={song.id}
                className="song"
                aria-label={song.title + " " + copy.by + " " + song.artist}
                aria-pressed={selected === index}
                onClick={() =>
                  selected === index ? toggle() : selectSong(index)
                }
              >
                <span className="number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="window">
                  <span className="ticker">
                    <span>{song.title}</span>
                    <span aria-hidden="true">{song.title}</span>
                  </span>
                  <span className="artist">{song.artist}</span>
                </span>
              </button>
            ))}
          </div>
          <div ref={container} className="spotify-player" />
          <div className="spotify-link">
            <a
              href={"https://open.spotify.com/track/" + track.id}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.openSpotify} ↗
            </a>
            {status === "unavailable" && <span>{copy.unavailable}</span>}
            {status === "loading" && <span>{copy.loading}</span>}
          </div>
          {duration > 0 && (
            <div className="timeline">
              <span id="elapsed">{clock(elapsed)}</span>
              <input
                id="position"
                type="range"
                aria-label={copy.seek}
                min="0"
                max={duration}
                step="0.01"
                value={elapsed}
                aria-valuetext={clock(elapsed)}
                onChange={(event) => seek(event.currentTarget.valueAsNumber)}
              />
              <span id="length">{clock(Math.round(duration))}</span>
            </div>
          )}
          <div className="transport">
            <button
              id="previous"
              aria-label={copy.previous}
              onClick={() => selectSong(selected - 1)}
            >
              ◀◀
            </button>
            <button className="cta" id="play" onClick={toggle}>
              {playing ? copy.pause : copy.play}
            </button>
            <button
              id="next"
              aria-label={copy.next}
              onClick={() => selectSong(selected + 1)}
            >
              ▶▶
            </button>
          </div>
        </div>
        <Turntable playing={playing} elapsed={elapsed} language={language} />
      </section>
      <button
        id="sound"
        aria-label={copy.background}
        aria-pressed={playing}
        onClick={toggle}
      >
        <span aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <b>{playing ? copy.soundOn : copy.playMusic}</b>
      </button>
    </>
  );
}
