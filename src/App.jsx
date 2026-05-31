import { useEffect, useState } from "react";
import Hero from "./components/Hero.jsx";
import Interior from "./components/Interior.jsx";
import Architecture from "./components/Architecture.jsx";
import Preloader from "./components/Preloader.jsx";
import { useImageSequence } from "./hooks/useImageSequence.js";

const FRAME_FOLDER = "/construction-frames";
const FRAME_COUNT = 188;

export default function App() {
  const { frames, ready, progress } = useImageSequence({
    folder: FRAME_FOLDER,
    count: FRAME_COUNT,
    prefix: "ezgif-frame-",
    ext: "jpg",
    pad: 3,
  });

  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    if (!ready) {
      document.body.style.overflow = "hidden";
      return;
    }
    const t = setTimeout(() => {
      document.body.style.overflow = "";
      setShowPreloader(false);
    }, 850);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <main className="relative w-full" style={{ backgroundColor: "var(--bg)" }}>
      <Preloader
        progress={progress}
        visible={showPreloader}
        total={FRAME_COUNT}
      />
      {ready && (
        <>
          <Hero frames={frames} />
          <Interior />
          <Architecture />
        </>
      )}
    </main>
  );
}
