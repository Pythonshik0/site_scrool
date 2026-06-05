import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const HERO_VIDEO_SRC = "/video/hero-building.mp4";

/**
 * Hero поддерживает два режима фона:
 *   • "video"  — fullscreen зацикленное видео (default)
 *   • "canvas" — пофреймовая scroll-scrub анимация 188 кадров
 *
 * Текстовые overlay-стейджи реагируют на скролл одинаково в обоих режимах.
 */
const HERO_MODES = [
  { id: "video", label: "Видео" },
  { id: "canvas", label: "Сборка" },
];

/**
 * Hero = header + scrollytelling.
 *
 * Layout:
 *   <section> высотой 500vh даёт реальную дистанцию скролла.
 *   <div> внутри — sticky / h-screen — держит canvas и хедер пришпиленными.
 *   useScroll меряет прогресс этой секции относительно вьюпорта.
 *   useSpring сглаживает прогресс, useTransform мапит 0..1 -> 0..N-1.
 *   useMotionValueEvent перерисовывает canvas без ре-рендеров React.
 */

/**
 * Этапы стройки. Каждый range = [enter, peak, hold, exit] в долях скролла.
 * enter→peak: появление, peak→hold: видим, hold→exit: уход.
 * Последний этап имеет hold/exit за пределами 1.0 — он остаётся виден до конца.
 */
const STAGES = [
  { eyebrow: "I", title: "Фундамент", range: [0.15, 0.22, 0.32, 0.4] },
  { eyebrow: "II", title: "Каркас", range: [0.42, 0.5, 0.6, 0.68] },
  { eyebrow: "III", title: "Свет", range: [0.7, 0.78, 0.88, 0.95] },
];

export default function Hero({ frames }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const lastDrawnIndexRef = useRef(-1);

  // Видео — активный режим по умолчанию. Можно переключить в "сборку"
  // через ModeToggle в хедере.
  const [mode, setMode] = useState("video");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const frameIndex = useTransform(
    smoothProgress,
    [0, 1],
    [0, Math.max(frames.length - 1, 0)]
  );

  // --- Canvas drawing ----------------------------------------------------

  const draw = useCallback(
    (rawIndex) => {
      const canvas = canvasRef.current;
      if (!canvas || frames.length === 0) return;

      const index = Math.min(
        frames.length - 1,
        Math.max(0, Math.round(rawIndex))
      );
      if (index === lastDrawnIndexRef.current) return;

      const img = frames[index];
      if (!img) return;

      const ctx = canvas.getContext("2d");
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;

      const scale = Math.max(cw / img.width, ch / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);

      lastDrawnIndexRef.current = index;
    },
    [frames]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnIndexRef.current = -1;
      draw(frameIndex.get());
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
    // mode в deps: при переключении на canvas-режим эффект ре-ранится
    // и подхватывает только что отрисованный <canvas> в DOM.
  }, [draw, frameIndex, mode]);

  useEffect(() => {
    if (frames.length > 0) draw(frameIndex.get());
  }, [frames, draw, frameIndex, mode]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    draw(latest);
  });

  // --- Overlays animated by scroll --------------------------------------

  // Главный заголовок исчезает быстро, как только начался скролл.
  const titleOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);
  const titleY = useTransform(smoothProgress, [0, 0.08], [0, -40]);

  // Счётчик прогресса (top-right).
  const counter = useTransform(smoothProgress, (p) =>
    String(Math.round(p * 100)).padStart(3, "0")
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{
        // В режиме видео секция = 1 экран (обычный скролл вниз).
        // В режиме сборки = 500vh, чтобы было где скроллить кадры и стейджи.
        height: mode === "video" ? "100vh" : "500vh",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Фон: видео ИЛИ canvas пофреймовая анимация */}
        {mode === "video" ? (
          <video
            key={HERO_VIDEO_SRC}
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 block h-full w-full object-cover"
            style={{ backgroundColor: "var(--bg)" }}
          />
        ) : (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full"
            style={{ backgroundColor: "var(--bg)" }}
          />
        )}

        {/* Виньетка для кинематографичной подачи */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        {/* Градиент снизу — обеспечивает читаемость текста этапов */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[60vh]"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.25) 45%, transparent 100%)",
          }}
        />

        {/* Header */}
        <Header counter={counter} mode={mode} setMode={setMode} />

        {/* Центральный заголовок.
            • Видео-режим: остаётся видимым на всём скролле (opacity 1).
            • Сборка-режим: фейдится с лифтом, освобождая место для стейджей. */}
        <motion.div
          style={{
            opacity: mode === "video" ? 1 : titleOpacity,
            y: mode === "video" ? 0 : titleY,
          }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="mb-8 text-[11px] uppercase tracking-[0.5em] text-white/45">
            Жилой комплекс · I очередь
          </p>

          <h1
            className="font-sans font-light leading-[0.88] tracking-tightest text-white/95"
            style={{ fontSize: "clamp(4rem, 14vw, 14rem)" }}
          >
            МАКСИМУС
          </h1>
        </motion.div>

        {/* Этапы стройки — только в режиме "Сборка" (canvas). В режиме
            "Видео" остаётся лишь центральный MAXIMUS, без скролл-текстов. */}
        {mode === "canvas" &&
          STAGES.map((stage) => (
            <Stage key={stage.eyebrow} progress={smoothProgress} {...stage} />
          ))}
      </div>
    </section>
  );
}

/* ---------- Stage / Reveal ---------------------------------------------- */

function Stage({ progress, range, eyebrow, title, body }) {
  const [enter, peak, hold, exit] = range;

  // Общая прозрачность блока — фейд на входе и на выходе
  const containerOpacity = useTransform(
    progress,
    [enter, peak, hold, exit],
    [0, 1, 1, 0]
  );

  // Eyebrow появляется первым
  const eyebrowOpacity = useTransform(
    progress,
    [enter, enter + (peak - enter) * 0.5],
    [0, 1]
  );
  const eyebrowY = useTransform(
    progress,
    [enter, enter + (peak - enter) * 0.5],
    [10, 0]
  );

  // Body появляется после заголовка
  const bodyStart = enter + (peak - enter) * 0.75;
  const bodyEnd = peak + Math.max(0, hold - peak) * 0.25;
  const bodyOpacity = useTransform(progress, [bodyStart, bodyEnd], [0, 1]);
  const bodyY = useTransform(progress, [bodyStart, bodyEnd], [20, 0]);

  return (
    <motion.div
      style={{ opacity: containerOpacity }}
      className="pointer-events-none absolute inset-x-0 bottom-[18vh] z-10 flex justify-center px-6"
    >
      <div className="max-w-2xl text-center">
        <motion.p
          style={{ opacity: eyebrowOpacity, y: eyebrowY }}
          className="mb-5 text-[10px] uppercase tracking-[0.5em] text-white/65"
        >
          {eyebrow}
        </motion.p>

        <RevealTitle title={title} progress={progress} range={range} />

        {body && (
          <motion.p
            style={{ opacity: bodyOpacity, y: bodyY }}
            className="mx-auto mt-6 max-w-md text-balance text-sm leading-relaxed text-white/70"
          >
            {body}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Заголовок: каждое слово сидит в overflow-hidden коробке и "выезжает"
 * снизу вверх как из-под маски — будто проявляется из изображения.
 * При выходе уезжает вверх с лёгкой задержкой между словами.
 */
function RevealTitle({ title, progress, range }) {
  const [enter, peak, hold, exit] = range;
  const words = title.split(" ");
  const span = Math.max(peak - enter, 0.001);
  const stagger = (span * 0.35) / Math.max(words.length, 1);

  return (
    <h2
      className="font-sans font-light leading-[1.05] tracking-tightest text-white/95"
      style={{
        fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
        textShadow: "0 2px 40px rgba(0,0,0,0.55)",
      }}
    >
      {words.map((word, i) => (
        <RevealWord
          key={`${word}-${i}`}
          word={word}
          progress={progress}
          range={[enter + i * stagger, peak + i * stagger * 0.4, hold, exit]}
          isLast={i === words.length - 1}
        />
      ))}
    </h2>
  );
}

function RevealWord({ word, progress, range, isLast }) {
  // 110% / -110% даёт небольшой запас, чтобы тень/спуск букв полностью пряталась.
  const y = useTransform(progress, range, ["110%", "0%", "0%", "-110%"]);
  return (
    <span
      className="inline-block overflow-hidden align-bottom"
      style={{ marginRight: isLast ? 0 : "0.22em", paddingBottom: "0.08em" }}
    >
      <motion.span className="inline-block will-change-transform" style={{ y }}>
        {word}
      </motion.span>
    </span>
  );
}

/* ---------- Header / Counter -------------------------------------------- */

function Header({ counter, mode, setMode }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-6 px-8 pt-8 md:px-14 md:pt-10">
      <a href="#" className="flex items-center gap-3">
        <img
          src="/logo/logo-maximus.png"
          alt="МАКСИМУС"
          className="h-8 w-auto"
        />
        <span className="text-[11px] uppercase tracking-[0.4em] text-white/85">
          МАКСИМУС
        </span>
      </a>

      <nav className="hidden gap-10 text-[11px] uppercase tracking-[0.32em] text-white/55 lg:flex">
        <a href="#residences" className="transition-colors hover:text-white/90">
          Резиденции
        </a>
        <a href="#architecture" className="transition-colors hover:text-white/90">
          Архитектура
        </a>
        <a href="#contact" className="transition-colors hover:text-white/90">
          Контакты
        </a>
      </nav>

      <div className="flex items-baseline gap-6">
        <ModeToggle mode={mode} setMode={setMode} />

        {/* Прогресс % — только в режиме "Сборка". В видео-режиме скролл
            идёт как на обычном сайте, без процентного счётчика. */}
        {mode === "canvas" && (
          <div className="hidden items-baseline gap-2 text-[10px] uppercase tracking-[0.42em] text-white/55 tabular-nums md:flex">
            <motion.span className="text-white/85">{counter}</motion.span>
            <span>%</span>
          </div>
        )}
      </div>
    </header>
  );
}

function ModeToggle({ mode, setMode }) {
  return (
    <div className="flex items-baseline gap-5 text-[10px] uppercase tracking-[0.32em]">
      {HERO_MODES.map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setMode(opt.id)}
            className={`relative pb-1.5 transition-colors ${
              active ? "text-white/95" : "text-white/40 hover:text-white/75"
            }`}
          >
            {opt.label}
            {active && (
              <motion.span
                layoutId="hero-mode-underline"
                className="absolute inset-x-0 bottom-0 h-px bg-white/90"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

