/**
 * VideoBanner — full-width видео-баннер в стиле Hero, заголовок h2.
 *
 * <VideoBanner videoSrc="/video/tour.mp4" poster="/photo/tour.jpg"
 *   eyebrow="Видеотур" title="Жизнь в МАКСИМУС" />
 */
export default function VideoBanner({ videoSrc, poster, eyebrow, title }) {
  return (
    <section className="hero banner">
      {videoSrc ? (
        <video
          className="ph media"
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <div className="ph">
          <span>video — tour.mp4</span>
        </div>
      )}
      <div className="veil" aria-hidden="true"></div>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="banner-title display">{title}</h2>
    </section>
  );
}
