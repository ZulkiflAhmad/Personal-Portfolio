'use client'

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { SplineScene } from "@/components/ui/splite"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

const ease = [0.22, 0.61, 0.36, 1] as const

export function SplineSceneBasic() {
  const robotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = robotRef.current;
    if (!container) return;

    const dispatch = (touch: Touch, type: string) => {
      const canvas = container.querySelector("canvas");
      if (!canvas) return;
      canvas.dispatchEvent(
        new MouseEvent(type, {
          bubbles: true,
          cancelable: true,
          clientX: touch.clientX,
          clientY: touch.clientY,
          screenX: touch.screenX,
          screenY: touch.screenY,
        })
      );
    };

    const onTouchStart = (e: TouchEvent) => dispatch(e.touches[0], "mousedown");
    const onTouchMove  = (e: TouchEvent) => dispatch(e.touches[0], "mousemove");
    const onTouchEnd   = (e: TouchEvent) => dispatch(e.changedTouches[0], "mouseup");

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove",  onTouchMove,  { passive: true });
    container.addEventListener("touchend",   onTouchEnd,   { passive: true });

    return () => {
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove",  onTouchMove);
      container.removeEventListener("touchend",   onTouchEnd);
    };
  }, []);

  return (
    <Card className="w-full bg-black/[0.96] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      {/* ── Mobile: stack (text top, robot bottom) ── Desktop: side by side */}
      <div className="flex flex-col md:flex-row md:h-[500px]">

        {/* Text */}
        <motion.div
          className="relative z-10 flex flex-col justify-center px-8 pt-12 pb-4 md:py-0 md:p-8 md:flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
          >
            Hi, I&apos;m Zulkifl Ahmad
          </motion.h1>

          <motion.p
            className="mt-4 text-neutral-400 max-w-lg mx-auto md:mx-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
          >
            AI &amp; Machine Learning enthusiast, Full-Stack Developer, and Computer Science
            student. I build intelligent applications, immersive web experiences, and
            scalable software solutions using Python, React, TypeScript, and modern AI
            technologies.
          </motion.p>
        </motion.div>

        {/* Robot — touch events forwarded as mouse events so the robot follows finger */}
        <motion.div
          ref={robotRef}
          className="relative w-full h-[300px] md:h-auto md:flex-1"
          style={{ touchAction: "none" }}
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </motion.div>

      </div>
    </Card>
  )
}
