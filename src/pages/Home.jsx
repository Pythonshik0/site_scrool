import { useEffect, useState } from "react";
import Hero from "../components/Hero.jsx";
import DualVideo from "../components/DualVideo.jsx";
import Editorial from "../components/Editorial.jsx";
import VideoBanner from "../components/VideoBanner.jsx";
import ApplyForm from "../components/ApplyForm.jsx";
import Footer from "../components/Footer.jsx";
import Preloader from "../components/Preloader.jsx";
import {
  BANNER_VIDEO,
  DUAL_VIDEO_LEFT,
  DUAL_VIDEO_RIGHT,
  useHeroVideoPreload,
} from "../hooks/useVideoPreload.js";

export default function Home() {
  const { ready: heroReady, progress } = useHeroVideoPreload();
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    if (heroReady) setBooted(true);
  }, [heroReady]);

  return (
    <>
      <Preloader progress={progress} visible={!heroReady} detail="Hero" />
      {booted && (
        <>
          <Hero />
          <DualVideo
            left={{
              sources: DUAL_VIDEO_LEFT,
              label: "Смена света",
              caption: "Фасады от рассвета до вечерней подсветки",
            }}
            right={{
              sources: DUAL_VIDEO_RIGHT,
              label: "Золотой час",
              caption: "Путь домой сквозь закатное небо",
            }}
          />
          <Editorial />
          <VideoBanner
            videoSources={BANNER_VIDEO}
            eyebrow="Видеотур"
            title="Жизнь в МАКСИМУС"
          />
          <ApplyForm />
          <Footer />
        </>
      )}
    </>
  );
}

