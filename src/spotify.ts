import { useEffect, useRef, useState } from "react";
import { tracks } from "./tracks";

type Playback = {
  playingURI: string;
  position: number;
  duration: number;
  isPaused: boolean;
  isBuffering: boolean;
};
interface Controller {
  play(): void;
  togglePlay(): void;
  loadUri(uri: string): void;
  seek(seconds: number): void;
  destroy(): void;
  addListener(event: "ready", callback: () => void): void;
  addListener(
    event: "playback_update",
    callback: (event: { data: Playback }) => void,
  ): void;
}
interface SpotifyAPI {
  createController(
    node: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: Controller) => void,
  ): void;
}
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyAPI) => void;
  }
}

let apiPromise: Promise<SpotifyAPI> | undefined;
function loadSpotify() {
  return (apiPromise ??= new Promise<SpotifyAPI>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.onerror = () => reject(new Error("Spotify unavailable"));
    document.head.append(script);
  }));
}

const uri = (index: number) => "spotify:track:" + tracks[index].id;
const idle = { playing: false, elapsed: 0, duration: 0 };

export function useSpotify() {
  const container = useRef<HTMLDivElement>(null);
  const controller = useRef<Controller | null>(null);
  const index = useRef(0);
  const nearEnd = useRef(false);
  const autoplayPending = useRef(true);
  const retryOnPaused = useRef(true);
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );
  const [playback, setPlayback] = useState(idle);

  function selectSong(request: number) {
    const next = (request + tracks.length) % tracks.length;
    index.current = next;
    nearEnd.current = false;
    autoplayPending.current = true;
    retryOnPaused.current = true;
    setSelected(next);
    setPlayback(idle);
    controller.current?.loadUri(uri(next));
    controller.current?.play();
  }

  useEffect(() => {
    const host = container.current!;
    let disposed = false;
    function retryAutoplay(event: Event) {
      if (!autoplayPending.current || !controller.current) return;
      if (
        event.target instanceof Element &&
        event.target.closest("#sound, #playlist, .transport, #position")
      )
        return;
      controller.current.play();
    }
    // A browser may block audible playback until the visitor interacts.
    document.addEventListener("click", retryAutoplay, true);
    document.addEventListener("keydown", retryAutoplay, true);
    const fail = () => {
      if (!disposed) setStatus("unavailable");
    };
    const timeout = window.setTimeout(fail, 12000);
    loadSpotify()
      .then((api) => {
        if (disposed) return;
        const slot = document.createElement("div");
        host.replaceChildren(slot);
        const initial = uri(index.current);
        api.createController(
          slot,
          { uri: initial, width: "100%", height: 80 },
          (embed) => {
            if (disposed) {
              embed.destroy();
              return;
            }
            const iframe = host.querySelector("iframe");
            if (iframe) {
              const permissions = iframe.getAttribute("allow") ?? "";
              const allowsAutoplay = permissions
                .split(";")
                .some((entry) => /^autoplay(?:\s|$)/.test(entry.trim()));
              if (!allowsAutoplay) {
                iframe.setAttribute(
                  "allow",
                  permissions ? permissions + "; autoplay" : "autoplay",
                );
              }
            }
            embed.addListener("ready", () => {
              if (disposed) return;
              if (controller.current) {
                // Loading another URI can reinitialize the iframe.
                if (autoplayPending.current) embed.play();
                return;
              }
              window.clearTimeout(timeout);
              controller.current = embed;
              setStatus("ready");
              if (uri(index.current) !== initial)
                embed.loadUri(uri(index.current));
              embed.play();
            });
            embed.addListener("playback_update", ({ data }) => {
              if (disposed || data.playingURI !== uri(index.current)) return;
              if (!data.isPaused && !data.isBuffering)
                autoplayPending.current = false;
              // The last playing sample can be followed by a paused reset to zero.
              const resetAtEnd =
                nearEnd.current && data.isPaused && data.position === 0;
              const reachedEnd =
                data.duration > 0 && data.position >= data.duration;
              if (!data.isBuffering && (reachedEnd || resetAtEnd)) {
                selectSong(index.current + 1);
                return;
              }
              // The click-time play request can arrive before Spotify
              // switches tracks. Retry once on a settled, paused sample.
              if (
                autoplayPending.current &&
                retryOnPaused.current &&
                data.isPaused &&
                !data.isBuffering
              ) {
                retryOnPaused.current = false;
                embed.play();
              }
              nearEnd.current =
                !data.isPaused &&
                !data.isBuffering &&
                data.position > 0 &&
                data.duration > data.position &&
                data.duration - data.position <= 1500;
              setPlayback({
                playing: !data.isPaused && !data.isBuffering,
                elapsed: data.position / 1000,
                duration: data.duration / 1000,
              });
            });
          },
        );
      })
      .catch(fail);
    return () => {
      disposed = true;
      document.removeEventListener("click", retryAutoplay, true);
      document.removeEventListener("keydown", retryAutoplay, true);
      window.clearTimeout(timeout);
      controller.current?.destroy();
      controller.current = null;
      host.replaceChildren();
    };
  }, []);

  function toggle() {
    nearEnd.current = false;
    if (!controller.current) {
      container.current?.scrollIntoView({ block: "center" });
      return;
    }
    if (autoplayPending.current) {
      controller.current.play();
    } else {
      controller.current.togglePlay();
    }
  }
  function seek(elapsed: number) {
    nearEnd.current = false;
    controller.current?.seek(elapsed);
    setPlayback((old) => ({ ...old, elapsed }));
  }
  return { ...playback, selected, selectSong, toggle, seek, status, container };
}
