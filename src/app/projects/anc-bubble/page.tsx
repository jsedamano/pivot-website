"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useMounted } from "@/hooks/useMounted";

export default function AncBubblePage() {
  const mounted = useMounted();
  const { resolvedTheme } = useTheme();
  const bodyTextColor = mounted && resolvedTheme === "dark" ? "#d1d5db" : "#374151";

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-8 md:pt-12 md:pb-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(83,127,202,0.15),transparent)] dark:bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(126,160,216,0.12),transparent)]"
        />
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
            >
              ← Back to Projects
            </Link>
          </motion.div>

          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-6 text-4xl font-extrabold tracking-tight text-brand-600 dark:text-brand-400 md:text-6xl lg:text-7xl"
            >
              ANC Bubble
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed md:text-xl"
              style={{ color: mounted && resolvedTheme === "dark" ? "#d1d5db" : "#4b5563" }}
            >
              A speaker-based active noise cancellation system designed to create a quieter personal space
              without requiring earbuds, headphones, or physical contact with the listener.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="container-max pt-4 pb-12 md:pt-6 md:pb-16">
        <div className="mx-auto max-w-4xl">
          {/* PROJECT OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16 grid gap-12 md:grid-cols-2 md:items-center"
          >
            <div>
              <h2 className="mb-6 text-3xl font-bold">Project Overview</h2>
              <div className="space-y-4 leading-relaxed">
                <p style={{ color: bodyTextColor }}>
                  Active noise cancellation is a growing field that already provides useful features in
                  everyday life. However, there are situations where earbuds—the current most effective way
                  to deliver ANC—simply do not work or are far from ideal.
                </p>
                <p style={{ color: bodyTextColor }}>
                  We are designing a speaker system that uses active noise cancellation to form a sort of
                  “bubble of quiet” around a person, with no physical contact necessary. The system listens
                  to incoming noise and produces an opposing sound field intended to reduce it within a
                  focused area.
                </p>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="mb-6 text-xl font-bold">At a Glance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Format</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Speaker System</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Input</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Microphones</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Output</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Anti-noise</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Goal</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Contact-free Quiet</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* HOW IT WORKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="card mx-auto max-w-3xl p-5 md:p-6">
              <h2 className="mb-4 text-center text-xl font-bold">How ANC Bubble Works</h2>
              <div className="grid divide-y divide-black/5 dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
                {[
                  {
                    icon: "🎙️",
                    title: "Detect",
                    description: "Microphones measure the incoming sound near the target area.",
                  },
                  {
                    icon: "〰️",
                    title: "Calculate",
                    description: "The processor determines the anti-noise signal needed to oppose it.",
                  },
                  {
                    icon: "🔈",
                    title: "Cancel",
                    description: "Speakers project the signal to reduce noise around the listener.",
                  },
                ].map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.08 * index }}
                    className="px-3 py-4 text-center md:py-1"
                  >
                    <div className="mb-1.5 text-2xl" aria-hidden="true">{step.icon}</div>
                    <h3 className="mb-1 text-sm font-bold">{step.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: bodyTextColor }}>
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* SYSTEM CONCEPT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="mb-6 text-center text-3xl font-bold">System Concept</h2>
            <p className="mx-auto mb-8 max-w-3xl text-center leading-relaxed" style={{ color: bodyTextColor }}>
              The concept uses a feedback loop between microphones, a processing unit, and multiple speakers.
              Together, they aim to control sound within a specific region rather than across an entire room.
            </p>
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-black/5 bg-white shadow-lg dark:border-white/10">
              <Image
                src="/projects/anc-bubble/anc-bubble-1.png"
                alt="Diagram showing microphones, an ANC processor, and speakers creating a bubble of quiet around a person"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                preload
              />
            </div>
          </motion.div>

          {/* DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="mb-8 text-center text-3xl font-bold">Engineering the Quiet Zone</h2>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="card p-8">
                <h3 className="mb-4 text-2xl font-bold">The Challenge</h3>
                <p className="leading-relaxed" style={{ color: bodyTextColor }}>
                  Earbuds can control sound very close to the ear. A contact-free system has to manage sound
                  across open space, where reflections, movement, and distance can change the result. The
                  quiet zone must remain focused without making nearby areas less comfortable.
                </p>
              </div>
              <div className="card p-8">
                <h3 className="mb-4 text-2xl font-bold">Current Focus</h3>
                <ul className="list-disc space-y-3 pl-6 leading-relaxed">
                  <li><span className="font-medium">Timing and phase:</span> generate anti-noise quickly and accurately.</li>
                  <li><span className="font-medium">Speaker placement:</span> shape cancellation around a defined area.</li>
                  <li><span className="font-medium">Adaptation:</span> respond as the noise source or listener moves.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* CALL TO ACTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="card bg-brand-50/80 p-8 text-center dark:bg-gray-800/30 md:p-12"
          >
            <h2 className="mb-6 text-3xl font-bold">Interested in ANC Bubble?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed" style={{ color: bodyTextColor }}>
              We&apos;re exploring how acoustics, signal processing, and hardware design can make personal quiet
              spaces more practical. Get in touch if you&apos;d like to collaborate or learn more.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-600 px-6 py-3 font-medium text-brand-600 transition hover:bg-brand-600 hover:text-white dark:text-brand-400 dark:hover:text-white"
              >
                Get in Touch
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  aria-hidden="true"
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
