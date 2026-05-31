import { useEffect, useState } from "react";

/**
 * Preloads a numbered image sequence into memory before the animation begins.
 * Returns the loaded HTMLImageElement[] in index order plus progress (0..1).
 *
 * Filenames follow the pattern: `${folder}/${prefix}${NNN}.${ext}`
 * e.g. /construction-frames/frame_001.jpg
 */
export function useImageSequence({
  folder,
  count,
  prefix = "frame_",
  ext = "jpg",
  pad = 3,
}) {
  const [frames, setFrames] = useState([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const buffer = new Array(count);
    let done = 0;

    const tick = () => {
      if (cancelled) return;
      done += 1;
      setLoadedCount(done);
      if (done === count) {
        setFrames(buffer);
        setReady(true);
      }
    };

    for (let i = 0; i < count; i += 1) {
      const img = new Image();
      img.decoding = "async";
      const n = String(i + 1).padStart(pad, "0");
      img.src = `${folder}/${prefix}${n}.${ext}`;
      img.onload = () => {
        if (cancelled) return;
        buffer[i] = img;
        tick();
      };
      // Count errors so the preloader never hangs on a missing frame.
      img.onerror = () => {
        if (cancelled) return;
        buffer[i] = null;
        tick();
      };
    }

    return () => {
      cancelled = true;
    };
  }, [folder, count, prefix, ext, pad]);

  return {
    frames,
    ready,
    progress: count === 0 ? 1 : loadedCount / count,
  };
}
