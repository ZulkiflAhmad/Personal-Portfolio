"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 0.61, 0.36, 1] as const;

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  tech?: string[];
  features?: string[];
}

export interface Gallery4Props {
  title?: string;
  description?: string;
  items: Gallery4Item[];
}

const CARD_W = 340;
const GAP    = 16;
const STEP   = CARD_W + GAP;

/* ── Modal ─────────────────────────────────────────────────────────────── */
function ProjectModal({
  item,
  onClose,
}: {
  item: Gallery4Item;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          {/* Hero image */}
          <div className="relative h-56 w-full overflow-hidden rounded-t-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
          >
            <X className="size-4" />
          </button>

          {/* Content */}
          <div className="p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">{item.title}</h3>

            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              {item.description}
            </p>

            {/* Tech stack */}
            {item.tech && item.tech.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-3">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            {item.features && item.features.length > 0 && (
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-3">
                  Key Features
                </p>
                <ul className="space-y-2">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-neutral-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Gallery ────────────────────────────────────────────────────────────── */
const Gallery4 = ({
  title = "Projects",
  description = "A collection of projects I have built.",
  items,
}: Gallery4Props) => {
  const scrollRef  = useRef<HTMLDivElement>(null);
  const [current, setCurrent]   = useState(0);
  const [selected, setSelected] = useState<Gallery4Item | null>(null);

  const scrollTo = (index: number) => {
    scrollRef.current?.scrollTo({ left: index * STEP, behavior: "smooth" });
  };

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / STEP);
    setCurrent(Math.max(0, Math.min(idx, items.length - 1)));
  }, [items.length]);

  const canPrev = current > 0;
  const canNext = current < items.length - 1;

  return (
    <>
      <section className="py-16">
        {/* Header */}
        <div className="px-6 md:px-8 mb-10 flex items-end justify-between gap-4">
          <motion.div
            className="flex flex-col gap-2 min-w-0"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white lg:text-5xl">{title}</h2>
            <p className="text-sm text-neutral-400 line-clamp-2 md:line-clamp-none md:max-w-lg">{description}</p>
          </motion.div>
          <motion.div
            className="flex shrink-0 gap-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
          >
            <button
              onClick={() => scrollTo(current - 1)}
              disabled={!canPrev}
              aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:bg-white/10 disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => scrollTo(current + 1)}
              disabled={!canNext}
              aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:bg-white/10 disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        </div>

        {/* Cards track */}
        <motion.div
          ref={scrollRef}
          onScroll={handleScroll}
          className="hide-scrollbar flex gap-4 overflow-x-auto px-6 md:px-8"
          style={{ scrollSnapType: "x mandatory" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, delay: 0.15, ease }}
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              className="group shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/5"
              style={{ width: CARD_W, scrollSnapAlign: "start" }}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Image */}
              <div className="relative h-52 w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
              </div>

              {/* Text body */}
              <div className="bg-neutral-950 p-5">
                <p className="mb-2 text-base font-semibold text-white leading-snug">
                  {item.title}
                </p>
                <p className="mb-4 text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>

                {/* Tech pills */}
                {item.tech && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {item.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-neutral-400"
                      >
                        {t}
                      </span>
                    ))}
                    {item.tech.length > 3 && (
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-neutral-500">
                        +{item.tech.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                <button
                  onClick={() => setSelected(item)}
                  className="text-xs text-neutral-400 border-b border-neutral-700 pb-px hover:text-white hover:border-white transition-colors duration-200"
                >
                  Read more
                </button>
              </div>
            </motion.div>
          ))}

          <div className="shrink-0 w-8" />
        </motion.div>

        {/* Dots */}
        <div className="mt-6 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                current === i ? "w-6 bg-white" : "w-1.5 bg-white/25"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <ProjectModal item={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
};

export { Gallery4 };
