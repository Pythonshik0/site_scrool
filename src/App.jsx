import Hero from "./components/Hero.jsx";
import DualVideo from "./components/DualVideo.jsx";
import Editorial from "./components/Editorial.jsx";
import VideoBanner from "./components/VideoBanner.jsx";
import ApplyForm from "./components/ApplyForm.jsx";
import Footer from "./components/Footer.jsx";
import { useImageSequence } from "./hooks/useImageSequence.js";

// const FRAME_FOLDER = "/construction-frames";
const FRAME_FOLDER = "/construction-frames";
// В /test файлы названы frame_001.png … frame_030.png (с пропусками 003 и 026).
// count = 30, чтобы дойти до последнего кадра; пропущенные индексы хук
// пропускает без ошибок (рисуется предыдущий кадр).
const FRAME_COUNT = 188;

export default function App() {
  // Кадры стройки для режима "Сборка" внутри Hero.
  const { frames } = useImageSequence({
    folder: FRAME_FOLDER,
    count: FRAME_COUNT,
    prefix: "ezgif-frame-",
    ext: "jpg",
    pad: 3,
  });

  return (
    <>
      {/* Hero + Header (взяты из site_scrool-main): видео-режим и scroll-scrub сборки */}
      <Hero frames={frames} />

      {/* Два видео во всю ширину */}
      <DualVideo
        left={{
          /* src: "/video/day.mp4", */ label: "День",
          caption: "Фасад в дневном свете",
        }}
        right={{
          /* src: "/video/night.mp4", */ label: "Ночь",
          caption: "Архитектурная подсветка",
        }}
      />

      <Editorial />

      {/* Full-width видео-баннер в стиле Hero перед формой */}
      <VideoBanner
        /* videoSrc="/video/tour.mp4" poster="/photo/tour.jpg" */
        eyebrow="Видеотур"
        title="Жизнь в МАКСИМУС"
      />

      <ApplyForm />
      <Footer />
    </>
  );
}
