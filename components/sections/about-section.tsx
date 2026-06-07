"use client";

import { motion } from "framer-motion";
import { Music, Tv, Trophy } from "lucide-react";

const ease = [0.22, 0.61, 0.36, 1] as const;

const interests = [
  {
    Icon: Music,
    title: "Music",
    tag: "Always on shuffle",
    iconColor: "#1DB954",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    fallback: null as string | null,
    description:
      "Lo-fi while debugging, full volume during a build sprint. Big into R&B, hip-hop, and anything with a good groove.",
  },
  {
    Icon: Tv,
    title: "Anime",
    tag: "One Piece · Luffy",
    iconColor: "#fb923c",
    image: "/luffy.jpeg",
    fallback: null as string | null,
    description:
      "Attack on Titan, Death Note, Jujutsu Kaisen, One Piece — storytelling that hits different. Always something queued between commits.",
  },
  {
    Icon: Trophy,
    title: "Football",
    tag: "Match Day",
    iconColor: "#fbbf24",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    fallback: null as string | null,
    description:
      "Die-hard fan, match-day rituals and all. The strategy, the teamwork, the last-minute winners — football is the one thing that pulls me off the keyboard.",
  },
];

export function AboutSection() {
  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-8">

        {/* Label */}
        <motion.p
          className="text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
        >
          About me
        </motion.p>

        {/* Heading */}
        <motion.h2
          className="text-4xl font-bold text-white text-center mb-6 lg:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.05, ease }}
        >
          Beyond the code
        </motion.h2>

        {/* Bio */}
        <motion.p
          className="text-neutral-400 text-base leading-relaxed text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          CS student who gets just as excited about a clean algorithm as a
          perfectly crafted anime arc or a last-minute winner. Three things keep
          me going outside the IDE.
        </motion.p>

        {/* Image cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {interests.map(({ Icon, title, tag, description, iconColor, image, fallback }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: 0.15 + i * 0.1, ease }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 22 } }}
              className="group relative h-[420px] overflow-hidden rounded-2xl border border-white/8 cursor-default"
            >
              {/* Photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={title}
                onError={(e) => {
                  if (fallback) {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallback;
                  }
                }}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient overlay — strong at bottom, fades out at top */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

              {/* Top tag */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-sm">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: iconColor }}
                />
                <span className="text-[11px] font-medium text-white/80 tracking-wide">
                  {tag}
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {/* Icon badge */}
                <div
                  className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/60 backdrop-blur-sm"
                >
                  <Icon className="size-5" style={{ color: iconColor }} />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
