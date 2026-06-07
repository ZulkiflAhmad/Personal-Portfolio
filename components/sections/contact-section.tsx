"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin, Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const ease = [0.22, 0.61, 0.36, 1] as const;

const socials = [
  { label: "GitHub",    Icon: Github,      href: "https://github.com/zulkiflahmad" },
  { label: "LinkedIn",  Icon: Linkedin,    href: "https://linkedin.com/in/zulkifl-ahmad-14a709259" },
  { label: "Instagram", Icon: Instagram,   href: "https://instagram.com/zulkifl._.ahmad" },
  { label: "WhatsApp",  Icon: FaWhatsapp,  href: "https://wa.me/923075471164" },
];

function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function ContactSection() {
  return (
    <section className="relative border-t border-white/5 overflow-hidden">
      {/* Ambient glow — matches the AI targeting cursor cyan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[500px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(56,189,248,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 py-32 text-center">

        {/* Label */}
        <FadeUp delay={0}>
          <p className="text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6">
            Get in touch
          </p>
        </FadeUp>

        {/* Heading */}
        <FadeUp delay={0.07}>
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white mb-6 lg:text-5xl">
            Let&apos;s build something great.
          </h2>
        </FadeUp>

        {/* Tagline */}
        <FadeUp delay={0.13}>
          <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-14">
            Open to freelance projects, collaborations, and full-time
            opportunities. If you have an idea or a role in mind, I&apos;d love
            to hear it.
          </p>
        </FadeUp>

        {/* Email CTA */}
        <FadeUp delay={0.2}>
          <motion.a
            href="mailto:zulkiflbalochkhan@gmail.com"
            className="group inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 sm:px-7 py-4 text-white text-xs sm:text-sm font-medium mb-14 transition-colors duration-200 hover:bg-white/[0.08] hover:border-white/20 max-w-full"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
          >
            <Mail className="size-4 shrink-0 text-neutral-400 group-hover:text-sky-400 transition-colors duration-200" />
            <span className="truncate">zulkiflbalochkhan@gmail.com</span>
            <ArrowUpRight className="size-4 shrink-0 text-neutral-500 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
          </motion.a>
        </FadeUp>

        {/* Social links */}
        <FadeUp delay={0.27}>
          <div className="flex items-center justify-center gap-3">
            {socials.map(({ label, Icon, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-neutral-400 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
              >
                <Icon className="size-4" />
              </motion.a>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-white/5 py-8 text-center">
        <p className="text-xs text-neutral-700 tracking-wide">
          © {new Date().getFullYear()} Zulkifl Ahmad — Built with Next.js &amp; TypeScript
        </p>
      </div>
    </section>
  );
}
