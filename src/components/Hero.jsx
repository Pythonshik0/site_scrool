import { useEffect, useRef } from "react";
import SiteNav from "./SiteNav.jsx";
import { HERO_VIDEO } from "../hooks/useVideoPreload.js";
import { useInView } from "../hooks/useInView.js";

const HERO_POSTER =
  "/photo/hf_20260525_082342_6f5ebc77-af74-490e-b259-7ac1a88b318b_cell_1_min.webp";

export default function Hero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const inView = useInView(containerRef);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <section
      ref={containerRef}
      className="hero-scroll-video relative w-full"
      style={{ backgroundColor: "#000" }}
    >
      <SiteNav />

      <div className="hero-sticky sticky top-0 h-[100dvh] w-full overflow-hidden">
        <video
          ref={videoRef}
          key={HERO_VIDEO.mp4}
          poster={HERO_POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 block h-full w-full object-cover"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <source src={HERO_VIDEO.webm} type="video/webm" />
          <source src={HERO_VIDEO.mp4} type="video/mp4" />
        </video>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 50%, transparent 72%, rgba(0,0,0,0.18) 100%)",
          }}
        />
        <div className="hero-home-veil-bottom" aria-hidden />

        <div className="hero-home-copy">
          <p className="hero-home-eyebrow">Жилой комплекс · I очередь</p>
          <h1 className="hero-home-title display">МАКСИМУС</h1>
          <p className="hero-home-lede">
            Архитектура премиум-класса на берегу города
          </p>
        </div>
      </div>
    </section>
  );
}
