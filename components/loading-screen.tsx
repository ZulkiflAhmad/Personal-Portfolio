'use client'

import { useEffect, useState } from 'react'
import { CpuArchitecture } from '@/components/ui/cpu-architecture'

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true)
      setTimeout(() => setIsVisible(false), 600)
    }, 2200)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black ${
        isExiting ? 'loading-screen-exit' : ''
      }`}
    >
      {/* CPU diagram */}
      <div className="w-[340px] h-[170px] text-neutral-600">
        <CpuArchitecture
          width="100%"
          height="100%"
          text="CPU"
          animateText
          animateLines
          animateMarkers
        />
      </div>

      {/* Name + status */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <p className="text-xs tracking-[0.3em] text-neutral-500 uppercase">
          Zulkifl Ahmad
        </p>

        {/* Animated dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1 h-1 rounded-full bg-neutral-600"
              style={{
                animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.4); }
        }
      `}</style>
    </div>
  )
}
