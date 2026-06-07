"use client";
import { motion } from "framer-motion";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";

const testimonials = [
  {
    quote:
      "Zulkifl built our lead automation pipeline from scratch in under two weeks. The Apollo + Hunter + Gmail integration worked flawlessly on day one — we went from 20 cold outreaches a day to over 200, completely hands-off. Genuinely impressive engineering.",
    name: "Sarah Mitchell",
    designation: "CTO · NexGen Ventures",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=faces&fit=crop&w=600&h=600&q=80",
  },
  {
    quote:
      "The AI content pipeline Zulkifl delivered cut our video production time by 80%. Script generation, Whisper transcription, highlight clipping — it all ran as one seamless workflow. He clearly understands both the ML side and the production engineering side.",
    name: "Daniel Osei",
    designation: "Head of Product · Stackify AI",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=faces&fit=crop&w=600&h=600&q=80",
  },
  {
    quote:
      "Our school portal used to require three staff members just to handle daily queries. Zulkifl's LLM-powered interface now handles 90% of those automatically, with role-based scoping that keeps student data properly isolated. Teachers love it.",
    name: "Aisha Rauf",
    designation: "Academic Director · BrightPath Academy",
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=faces&fit=crop&w=600&h=600&q=80",
  },
  {
    quote:
      "Zulkifl's Trading Card Vault had the best search and filter UX I've seen in any collector app. Live market pricing, collection analytics, CSV import/export — all running smoothly on a clean React/Node stack. He delivers polished work.",
    name: "Marcus Lehmann",
    designation: "Senior Engineer · Cardex Marketplace",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=faces&fit=crop&w=600&h=600&q=80",
  },
];

const ease = [0.22, 0.61, 0.36, 1] as const;

export function TestimonialsSection() {
  return (
    <section className="py-24 border-t border-white/5">
      <div className="flex flex-col items-center px-6">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="mb-3 text-xs font-semibold tracking-widest uppercase text-neutral-500">
            Testimonials
          </p>
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            What people say
          </h2>
          <p className="mt-4 text-sm text-neutral-400 max-w-md mx-auto">
            Feedback from clients and collaborators on real projects.
          </p>
        </motion.div>

        {/* Circular testimonials — dark variant */}
        <motion.div
          className="w-full flex justify-center"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
        >
        <CircularTestimonials
          testimonials={testimonials}
          autoplay={true}
          colors={{
            name: "#f7f7ff",
            designation: "#a1a1aa",
            testimony: "#d4d4d8",
            arrowBackground: "#0582CA",
            arrowForeground: "#f7f7ff",
            arrowHoverBackground: "#f7f7ff",
          }}
          fontSizes={{
            name: "24px",
            designation: "14px",
            quote: "16px",
          }}
        />
        </motion.div>
      </div>
    </section>
  );
}
