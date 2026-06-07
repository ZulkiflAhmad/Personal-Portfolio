"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

/* ── 3-D tilt card ─────────────────────────────────────────────────────── */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      className={cn("cursor-default", className)}
    >
      {children}
    </motion.div>
  );
}

/* ── Single testimonial card ────────────────────────────────────────────── */
function TestimonialCard({
  item,
  index,
  active,
  total,
  onClick,
}: {
  item: Testimonial;
  index: number;
  active: number;
  total: number;
  onClick: () => void;
}) {
  const offset = index - active;
  const absOffset = Math.abs(offset);

  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const blur = useMotionValue(0);
  const alpha = useMotionValue(0);
  const lightFilter = useMotionTemplate`drop-shadow(${dx}px ${dy}px ${blur}px rgba(0,0,0,${alpha}))`;

  const isActive = index === active;

  const y = offset * 12;
  const scale = 1 - absOffset * 0.06;
  const zIndex = total - absOffset;
  const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.2;

  return (
    <motion.div
      onClick={onClick}
      animate={{ y, scale, opacity, zIndex }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="absolute inset-x-0 mx-auto w-full max-w-lg"
      style={{ filter: isActive ? lightFilter : "none" }}
    >
      <TiltCard className={cn("w-full", !isActive && "pointer-events-none")}>
        <div
          className={cn(
            "rounded-2xl border border-white/10 bg-neutral-900/80 p-8 shadow-xl backdrop-blur-sm",
            isActive && "border-white/20 bg-neutral-900"
          )}
        >
          {/* Quote mark */}
          <div className="mb-4 text-5xl font-serif leading-none text-white/20 select-none">&ldquo;</div>

          <p className="mb-6 text-base leading-relaxed text-neutral-300">{item.quote}</p>

          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 ring-2 ring-white/10">
              <AvatarImage src={item.avatar} alt={item.name} />
              <AvatarFallback className="text-xs text-neutral-300">
                {item.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-white">{item.name}</p>
              <p className="text-xs text-neutral-500">
                {item.role} · {item.company}
              </p>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ── Animated card stack ────────────────────────────────────────────────── */
export function AnimatedCardsStack({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="relative mx-auto h-72 w-full max-w-lg">
      {items.map((item, i) => (
        <TestimonialCard
          key={item.id}
          item={item}
          index={i}
          active={active}
          total={items.length}
          onClick={() => setActive(i)}
        />
      ))}
    </div>
  );
}
