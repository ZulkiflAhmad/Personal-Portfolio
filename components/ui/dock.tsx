"use client"

import * as React from "react"
import { useRef, useContext, createContext } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { cn } from "@/lib/utils"

// ─── Context ────────────────────────────────────────────────────────────────
interface DockContextValue {
  mouseX: MotionValue<number>
  baseSize: number
  maxSize: number
}

const DockContext = createContext<DockContextValue>(null!)

// ─── Separator ──────────────────────────────────────────────────────────────
export function DockSeparator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-1 h-8 w-px self-center shrink-0 bg-white/10",
        className
      )}
    />
  )
}

// ─── Icon ────────────────────────────────────────────────────────────────────
interface DockIconProps {
  className?: string
  src?: string
  href?: string
  name: string
  children?: React.ReactNode
}

export function DockIcon({ className, src, href = "#", name, children }: DockIconProps) {
  const { mouseX, baseSize, maxSize } = useContext(DockContext)
  const ref = useRef<HTMLDivElement>(null)

  // Distance from cursor center to icon center (client coords)
  const distance = useTransform(mouseX, (x) => {
    const el = ref.current
    if (!el) return Infinity
    const rect = el.getBoundingClientRect()
    return x - (rect.left + rect.width / 2)
  })

  // Map distance to size with a soft falloff radius of 140px
  const sizeTransform = useTransform(
    distance,
    [-140, 0, 140],
    [baseSize, maxSize, baseSize]
  )

  // Spring makes it feel physical
  const size = useSpring(sizeTransform, {
    mass: 0.08,
    stiffness: 180,
    damping: 14,
  })

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      className={cn("relative shrink-0 flex items-end justify-center", className)}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-full w-full items-center justify-center rounded-xl
          border border-white/10 bg-gradient-to-b from-white/15 to-white/5
          shadow-[0_2px_8px_rgba(0,0,0,0.4)] backdrop-blur-sm
          transition-colors duration-150 hover:border-white/20 hover:from-white/20"
      >
        {/* Tooltip */}
        <span className="
          pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2
          whitespace-nowrap rounded-md border border-white/10
          bg-neutral-900/90 px-2 py-1 text-[11px] text-white
          opacity-0 transition-opacity duration-150 group-hover:opacity-100
        ">
          {name}
        </span>

        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={name}
            className="h-[72%] w-[72%] object-contain"
          />
        ) : (
          children
        )}
      </a>
    </motion.div>
  )
}

// ─── Dock ────────────────────────────────────────────────────────────────────
interface DockProps {
  className?: string
  children: React.ReactNode
  baseSize?: number
  maxSize?: number
}

export function Dock({
  className,
  children,
  baseSize = 48,
  maxSize = 80,
}: DockProps) {
  const mouseX = useMotionValue(Infinity)

  return (
    <DockContext.Provider value={{ mouseX, baseSize, maxSize }}>
      <nav
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="Tech Stack Dock"
      >
        <div
          className={cn(
            "flex items-end gap-1.5 px-2 py-2",
            className
          )}
        >
          {children}
        </div>
      </nav>
    </DockContext.Provider>
  )
}
