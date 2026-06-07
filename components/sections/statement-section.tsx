"use client";
import { motion } from "framer-motion";

const text =
  "I blend creativity with technical expertise to build AI/ML solutions that drive real-world impact.";

const words = text.split(" ");

export function StatementSection() {
  return (
    <section className="py-20 px-8 border-t border-white/5">
      <motion.p
        className="max-w-4xl mx-auto text-center text-4xl font-bold leading-tight tracking-tight text-white lg:text-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.028 }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={{
              hidden:  { filter: "blur(8px)", opacity: 0, y: 6 },
              visible: { filter: "blur(0px)", opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            style={{ display: "inline-block" }}
          >
            {word}&nbsp;
          </motion.span>
        ))}
      </motion.p>
    </section>
  );
}
