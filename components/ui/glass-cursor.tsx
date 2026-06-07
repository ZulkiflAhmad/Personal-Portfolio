"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface Ripple { id: number; cx: number; cy: number }

/*
  AI Targeting Cursor
  ─────────────────────────────────────────────────────────────
  Two-layer design:
    • Inner dot  — snaps instantly (high stiffness), represents precision
    • Outer ring — trails slightly (lower stiffness), represents scan radius

  On hover → both shift to cyan (AI "target locked" signal)
  On click → ring compresses, dot shrinks, ripple expands from click point

  No fixed overlays → no interference with backdrop-filter on dock icons.
*/
export function GlassCursor() {
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);

  /* Inner dot — near-instant */
  const dx = useSpring(rawX, { stiffness: 440, damping: 28, mass: 0.22 });
  const dy = useSpring(rawY, { stiffness: 440, damping: 28, mass: 0.22 });

  /* Outer ring — slight lag for depth */
  const rx = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.55 });
  const ry = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.55 });

  const [visible, setVisible] = useState(false);
  const [hover, setHover]     = useState(false);
  const [click, setClick]     = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const ridx = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      setHover(
        !!(e.target as HTMLElement).closest(
          "a, button, [role='button'], input, select, textarea, label, [data-interactive]"
        )
      );
    };

    const onDown = (e: MouseEvent) => {
      setClick(true);
      const id = ++ridx.current;
      setRipples((r) => [...r, { id, cx: e.clientX, cy: e.clientY }]);
      setTimeout(() => setRipples((r) => r.filter((rr) => rr.id !== id)), 700);
    };

    const onUp    = () => setClick(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [rawX, rawY, visible]);

  /* ─── Cyan: AI "locked on" colour ──────────────────────────────────── */
  const cyan    = "rgba(56, 189, 248, 0.95)"; // sky-400
  const cyanDim = "rgba(56, 189, 248, 0.6)";
  const white   = "rgba(255, 255, 255, 0.9)";
  const whiteDim= "rgba(255, 255, 255, 0.45)";

  return (
    <>
      {/* Hide system cursor */}
      <style>{`*, *::before, *::after { cursor: none !important; }`}</style>

      {/* ── Outer tracking ring ─────────────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99988]"
        style={{ x: rx, y: ry }}
      >
        <div style={{ transform: "translate(-50%, -50%)" }}>
          <motion.div
            className="rounded-full"
            animate={{
              width:   hover ? 44 : 32,
              height:  hover ? 44 : 32,
              opacity: visible ? (hover ? 0.9 : 0.48) : 0,
              scale:   click ? 0.7 : 1,
            }}
            transition={{
              width:   { type: "spring", stiffness: 260, damping: 24 },
              height:  { type: "spring", stiffness: 260, damping: 24 },
              opacity: { duration: 0.25 },
              scale:   { type: "spring", stiffness: 500, damping: 25 },
            }}
            style={{
              borderWidth:  1,
              borderStyle:  "solid",
              borderColor:  hover ? cyanDim : whiteDim,
              transition:   "border-color 0.2s ease",
            }}
          />
        </div>
      </motion.div>

      {/* ── Inner precision dot ─────────────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99993]"
        style={{ x: dx, y: dy }}
      >
        <div style={{ transform: "translate(-50%, -50%)" }}>
          <motion.div
            className="rounded-full"
            animate={{
              width:   click ? 2 : (hover ? 5 : 4),
              height:  click ? 2 : (hover ? 5 : 4),
              opacity: visible ? 1 : 0,
              scale:   click ? 0.6 : 1,
            }}
            transition={{
              width:   { type: "spring", stiffness: 600, damping: 28 },
              height:  { type: "spring", stiffness: 600, damping: 28 },
              opacity: { duration: 0.2 },
              scale:   { type: "spring", stiffness: 700, damping: 25 },
            }}
            style={{
              backgroundColor: hover ? cyan : white,
              boxShadow: hover
                ? `0 0 7px ${cyan}, 0 0 20px rgba(56,189,248,0.35)`
                : `0 0 6px ${white}, 0 0 14px rgba(255,255,255,0.25)`,
              transition: "background-color 0.2s ease, box-shadow 0.2s ease",
            }}
          />
        </div>
      </motion.div>

      {/* ── Click ripple ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            aria-hidden="true"
            className="pointer-events-none fixed z-[99987] rounded-full"
            style={{
              left:        r.cx,
              top:         r.cy,
              x:           "-50%",
              y:           "-50%",
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: hover ? cyanDim : whiteDim,
            }}
            initial={{ width: 8,  height: 8,  opacity: 0.75 }}
            animate={{ width: 56, height: 56, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.12, 0.88, 0.32, 1] }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
