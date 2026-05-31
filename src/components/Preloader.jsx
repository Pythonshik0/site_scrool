import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ progress, visible, total = 200 }) {
  const pct = Math.round(progress * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="flex w-full max-w-[420px] flex-col items-center px-8">
            <div className="mb-10 flex w-full items-baseline justify-between text-[11px] uppercase tracking-[0.32em] text-white/40">
              <span>Maximus</span>
              <span>Загрузка</span>
            </div>

            {/* Hairline progress track */}
            <div className="relative h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-white/80"
                style={{ width: `${pct}%` }}
                transition={{ ease: "linear" }}
              />
            </div>

            <div className="mt-6 flex w-full items-baseline justify-between font-light tabular-nums">
              <span className="text-xs text-white/40">{total} кадров</span>
              <span className="text-2xl tracking-tighter text-white/90">
                {String(pct).padStart(3, "0")}
                <span className="text-white/40">%</span>
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
