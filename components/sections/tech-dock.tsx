"use client"

import type React from "react"
import type { ElementType } from "react"
import { motion } from "framer-motion"
import { Dock, DockIcon } from "@/components/ui/dock"
import {
  SiJavascript, SiTypescript, SiNodedotjs, SiPython, SiDart, SiFlutter, SiFlask, SiFastapi,
  SiReact, SiNextdotjs, SiTailwindcss, SiTensorflow, SiVite,
  SiGit, SiLinux, SiVscodium, SiAndroidstudio, SiNpm,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiSqlite, SiFirebase, SiSupabase,
} from "react-icons/si"

interface Tech { name: string; href: string; Icon: ElementType; color: string }

const languages: Tech[] = [
  { name: "JavaScript",   href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", Icon: SiJavascript,      color: "#F7DF1E" },
  { name: "TypeScript",   href: "https://www.typescriptlang.org",                           Icon: SiTypescript,      color: "#3178C6" },
  { name: "Node.js",      href: "https://nodejs.org",                                       Icon: SiNodedotjs,       color: "#5FA04E" },
  { name: "Python",       href: "https://www.python.org",                                   Icon: SiPython,          color: "#3776AB" },
  { name: "Dart",         href: "https://dart.dev",                                         Icon: SiDart,            color: "#0175C2" },
  { name: "Flutter",      href: "https://flutter.dev",                                      Icon: SiFlutter,         color: "#54C5F8" },
  { name: "Flask",        href: "https://flask.palletsprojects.com",                        Icon: SiFlask,           color: "#FFFFFF" },
  { name: "FastAPI",      href: "https://fastapi.tiangolo.com",                             Icon: SiFastapi,         color: "#009688" },
]

const frameworks: Tech[] = [
  { name: "React",        href: "https://react.dev",           Icon: SiReact,       color: "#61DAFB" },
  { name: "Next.js",      href: "https://nextjs.org",          Icon: SiNextdotjs,   color: "#FFFFFF" },
  { name: "Tailwind CSS", href: "https://tailwindcss.com",     Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "TensorFlow",   href: "https://www.tensorflow.org",  Icon: SiTensorflow,  color: "#FF6F00" },
  { name: "Vite",         href: "https://vitejs.dev",          Icon: SiVite,        color: "#646CFF" },
]

const tools: Tech[] = [
  { name: "Git",            href: "https://git-scm.com",                     Icon: SiGit,              color: "#F05032" },
  { name: "Linux",          href: "https://www.linux.org",                   Icon: SiLinux,            color: "#FCC624" },
  { name: "VS Code",        href: "https://code.visualstudio.com",           Icon: SiVscodium,         color: "#007ACC" },
  { name: "Android Studio", href: "https://developer.android.com/studio",    Icon: SiAndroidstudio,    color: "#3DDC84" },
  { name: "npm",            href: "https://www.npmjs.com",                   Icon: SiNpm,              color: "#CB3837" },
]

const databases: Tech[] = [
  { name: "PostgreSQL", href: "https://www.postgresql.org",  Icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB",    href: "https://www.mongodb.com",     Icon: SiMongodb,    color: "#47A248" },
  { name: "MySQL",      href: "https://www.mysql.com",       Icon: SiMysql,      color: "#4479A1" },
  { name: "Redis",      href: "https://redis.io",            Icon: SiRedis,      color: "#DC382D" },
  { name: "SQLite",     href: "https://www.sqlite.org",      Icon: SiSqlite,     color: "#44A8FF" },
  { name: "Firebase",   href: "https://firebase.google.com", Icon: SiFirebase,   color: "#FFCA28" },
  { name: "Supabase",   href: "https://supabase.com",        Icon: SiSupabase,   color: "#3FCF8E" },
]

function Sep() {
  return <div className="mx-1 h-8 w-px self-center shrink-0 bg-white/10" />
}

function TechIcon({ Icon, color }: { Icon: ElementType; color: string }) {
  return (
    <div className="flex h-[72%] w-[72%] items-center justify-center">
      <Icon style={{ width: "100%", height: "100%", color }} />
    </div>
  )
}

const ease = [0.22, 0.61, 0.36, 1] as const

export function TechDock() {
  return (
    <section className="py-12 border-t border-white/5">
      <motion.div
        className="container mx-auto px-6 mb-6"
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease }}
      >
        <p className="text-xs font-semibold tracking-widest uppercase text-neutral-500 text-center">
          Tech Stack
        </p>
      </motion.div>

      <motion.div
        className="overflow-x-auto px-6 hide-scrollbar"
        style={{ WebkitOverflowScrolling: "touch" } as React.CSSProperties}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, delay: 0.1, ease }}
      >
        <div className="flex justify-center min-w-max mx-auto">
          <Dock baseSize={44} maxSize={72}>
            {languages.map(({ name, href, Icon, color }) => (
              <DockIcon key={name} name={name} href={href}>
                <TechIcon Icon={Icon} color={color} />
              </DockIcon>
            ))}
            <Sep />
            {frameworks.map(({ name, href, Icon, color }) => (
              <DockIcon key={name} name={name} href={href}>
                <TechIcon Icon={Icon} color={color} />
              </DockIcon>
            ))}
            <Sep />
            {tools.map(({ name, href, Icon, color }) => (
              <DockIcon key={name} name={name} href={href}>
                <TechIcon Icon={Icon} color={color} />
              </DockIcon>
            ))}
            <Sep />
            {databases.map(({ name, href, Icon, color }) => (
              <DockIcon key={name} name={name} href={href}>
                <TechIcon Icon={Icon} color={color} />
              </DockIcon>
            ))}
          </Dock>
        </div>
      </motion.div>
    </section>
  )
}
