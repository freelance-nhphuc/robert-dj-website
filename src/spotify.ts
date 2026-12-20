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
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );
  const [playback, setPlayback] = useState(idle);

  function selectSong(request: number) {
    const next = (request + tracks.length) % tracks.length;
    index.current = next;
    nearEnd.current = false;
    setSelected(next);
    setPlayback(idle);
    controller.current?.loadUri(uri(next));
    controller.current?.play();
  }

  useEffect(() => {
    const host = container.current!;
    let disposed = false;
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
            embed.addListener("ready", () => {
              if (disposed || controller.current) return;
              window.clearTimeout(timeout);
              controller.current = embed;
              setStatus("ready");
              if (uri(index.current) !== initial)
                embed.loadUri(uri(index.current));
              embed.play();
            });
            embed.addListener("playback_update", ({ data }) => {
              if (disposed || data.playingURI !== uri(index.current)) return;
              // The last playing sample can be followed by a paused reset to zero.
              const resetAtEnd =
                nearEnd.current && data.isPaused && data.position === 0;
              const reachedEnd =
                data.duration > 0 && data.position >= data.duration;
              if (!data.isBuffering && (reachedEnd || resetAtEnd)) {
                selectSong(index.current + 1);
                return;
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
      window.clearTimeout(timeout);
      controller.current?.destroy();
      controller.current = null;
      host.replaceChildren();
    };
  }, []);

  function toggle() {
    nearEnd.current = false;
    if (controller.current) controller.current.togglePlay();
    else container.current?.scrollIntoView({ block: "center" });
  }
  function seek(elapsed: number) {
    nearEnd.current = false;
    controller.current?.seek(elapsed);
    setPlayback((old) => ({ ...old, elapsed }));
  }
  return { ...playback, selected, selectSong, toggle, seek, status, container };
}
