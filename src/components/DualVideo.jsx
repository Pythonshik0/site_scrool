import { useEffect, useRef } from "react";
import { useInView } from "../hooks/useInView.js";

/** Секция сразу под hero — грузим декодер сразу, play/pause по видимости блока. */
function Pane({ sources, label, caption, fallback, inView }) {
  const videoRef = useRef(null);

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
    <div className="dv-pane">
      {sources ? (
        <video
          ref={videoRef}
          className="ph media"
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={sources.webm} type="video/webm" />
          <source src={sources.mp4} type="video/mp4" />
        </video>
      ) : (
        <div className="ph">
          <span>video — {fallback}</span>
        </div>
      )}
      <div className="dv-veil" aria-hidden="true"></div>
      <div className="dv-cap">
        <span className="dv-label display">{label}</span>
        <span className="dv-caption">{caption}</span>
      </div>
    </div>
  );
}

export default function DualVideo({ left = {}, right = {} }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, "400px 0px 400px 0px");

  return (
    <section ref={sectionRef} className="dual-video">
      <Pane {...left} inView={inView} fallback="day.mp4" />
      <Pane {...right} inView={inView} fallback="night.mp4" />
    </section>
  );
}
