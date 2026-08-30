"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useMounted } from "@/hooks/useMounted";

const projectImage = "/projects/sensory-substitution%20/sensory-substitution-1.png";

export default function SensorySubstitutionPage() {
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
              Sensory Substitution
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed md:text-xl"
              style={{ color: mounted && resolvedTheme === "dark" ? "#d1d5db" : "#4b5563" }}
            >
              An early-stage research project exploring how information normally received through one sense
              can be translated into another to support independence and everyday awareness.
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
                  Sensory loss can have a severe impact on a person&apos;s daily life. This project investigates
                  whether information from a lost sense can be delivered in a new way to improve independence
                  and quality of life.
                </p>
                <p style={{ color: bodyTextColor }}>
                  Research suggests that people can learn to interpret familiar information when it is
                  presented through a different sensory channel. For example, optical data describing objects
                  in a room could be converted into patterns of vibration on the skin, allowing the wearer to
                  build an understanding of shapes, edges, and locations through touch.
                </p>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="mb-6 text-xl font-bold">At a Glance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Input</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Optical Data</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Translation</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Visual to Tactile</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Output</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Vibration Patterns</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Focus</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Spatial Awareness</span>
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
              <h2 className="mb-4 text-center text-xl font-bold">How Sensory Substitution Works</h2>
              <div className="grid divide-y divide-black/5 dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
                {[
                  {
                    icon: "📷",
                    title: "Capture",
                    description: "A camera or optical sensor collects information about the environment.",
                  },
                  {
                    icon: "⚙️",
                    title: "Translate",
                    description: "A processor converts visual features into structured vibration patterns.",
                  },
                  {
                    icon: "〰️",
                    title: "Interpret",
                    description: "The wearer learns to associate those patterns with objects and locations.",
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
            <h2 className="mb-6 text-center text-3xl font-bold">From Vision to Touch</h2>
            <p className="mx-auto mb-8 max-w-3xl text-center leading-relaxed" style={{ color: bodyTextColor }}>
              The proposed system uses a camera, a processing unit, and a vibrotactile wearable to preserve
              useful environmental information while changing the way that information reaches the user.
            </p>
            <div className="relative aspect-[977/517] overflow-hidden rounded-xl border border-black/5 bg-white shadow-lg dark:border-white/10">
              <Image
                src={projectImage}
                alt="Sensory substitution concept converting visual information into vibrotactile patterns"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                preload
              />
            </div>
          </motion.div>

          {/* RESEARCH DIRECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="mb-8 text-center text-3xl font-bold">Research Direction</h2>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="card p-8">
                <h3 className="mb-4 text-2xl font-bold">What We&apos;re Exploring</h3>
                <p className="leading-relaxed" style={{ color: bodyTextColor }}>
                  The first challenge is deciding which parts of a visual scene are most useful and how to
                  represent them through touch without overwhelming the wearer. Shapes, edges, distance, and
                  location may each require a clear and learnable vibration pattern.
                </p>
              </div>
              <div className="card p-8">
                <h3 className="mb-4 text-2xl font-bold">Early Priorities</h3>
                <ul className="list-disc space-y-3 pl-6 leading-relaxed">
                  <li><span className="font-medium">Information mapping:</span> translate visual features into distinct tactile cues.</li>
                  <li><span className="font-medium">Adaptation:</span> adjust patterns as the user learns and provides feedback.</li>
                  <li><span className="font-medium">Wearability:</span> keep the device comfortable and practical for daily use.</li>
                </ul>
              </div>
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              This project is in early research. Its goal is to investigate supportive technology and it is
              not presented as a replacement for clinical care or an existing sensory aid.
            </p>
          </motion.div>

          {/* CALL TO ACTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="card bg-brand-50/80 p-8 text-center dark:bg-gray-800/30 md:p-12"
          >
            <h2 className="mb-6 text-3xl font-bold">Interested in Sensory Substitution?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed" style={{ color: bodyTextColor }}>
              We&apos;re excited by the possibilities of translating information across the senses. Get in touch
              if you&apos;d like to contribute to the research, prototyping, or human-centered design of this project.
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
