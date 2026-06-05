/**
 * DualVideo — два видео во всю ширину, на уровне Hero.
 *
 * left / right: { src?, label, caption }
 * Если src не задан — показывается полосатый плейсхолдер.
 */
function Pane({ src, label, caption, fallback }) {
  return (
    <div className="dv-pane">
      {src ? (
        <video className="ph media" src={src} autoPlay muted loop playsInline />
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
  return (
    <section className="dual-video">
      <Pane {...left} fallback="day.mp4" />
      <Pane {...right} fallback="night.mp4" />
    </section>
  );
}
