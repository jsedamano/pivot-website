"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useMounted } from "@/hooks/useMounted";

export default function SentioPage() {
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
              Sentio
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed md:text-xl"
              style={{ color: mounted && resolvedTheme === "dark" ? "#d1d5db" : "#4b5563" }}
            >
              A wrist-worn device that combines biometric signals, motion data, and personalized machine
              learning to recognize emotion-related patterns and respond with real-time haptic feedback.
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
                  Over 75% of the population suffers from symptoms of stress, and that is only one of many 
                  emotions people can deal with on a daily basis. Sentio is our approach to making those
                  patterns easier to recognize in the moment, using a wearable that can remain
                  with the user throughout the day.
                </p>
                <p style={{ color: bodyTextColor }}>
                  The device reads biometric signals and motion data to <strong>predict</strong> emotional
                  states like anger and anxiety and detect habits such as hair pulling or nail biting.
                  Machine learning tailors the analysis to each user and delivers real-time haptic feedback
                  upon detection, reinforcing beneficial habits and promoting emotional regulation.
                </p>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="mb-6 text-xl font-bold">At a Glance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Device</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Wrist-worn</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Inputs</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Biometric + Motion</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-600 dark:text-gray-400">Feedback</span>
                  <span className="text-right font-bold text-brand-600 dark:text-brand-400">Real-time Haptics</span>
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
              <h2 className="mb-4 text-center text-xl font-bold">How Sentio Works</h2>
              <div className="grid divide-y divide-black/5 dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
                {[
                  {
                    icon: "⌚",
                    title: "Sense",
                    description: "Biometric sensors and motion tracking capture changes throughout the day.",
                  },
                  {
                    icon: "🧠",
                    title: "Learn",
                    description: "Machine learning adapts the analysis to each user’s individual patterns.",
                  },
                  {
                    icon: "📳",
                    title: "Respond",
                    description: "A discreet haptic cue brings attention to a detected emotion or habit.",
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

          {/* SYSTEM OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="mb-6 text-center text-3xl font-bold">The Sentio System</h2>
            <p className="mx-auto mb-8 max-w-3xl text-center leading-relaxed" style={{ color: bodyTextColor }}>
              Sentio brings sensing, low-energy communication, machine-learning analysis, and haptic feedback
              together in one wearable concept.
            </p>
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-black/5 bg-white shadow-lg dark:border-white/10">
              <Image
                src="/projects/sentio/sentio-3.png"
                alt="Sentio wearable sensor system overview"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                preload
              />
            </div>
          </motion.div>

          {/* HARDWARE DEVELOPMENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="mb-8 text-center text-3xl font-bold">Hardware Development</h2>
            <div className="mb-8 grid items-stretch gap-8 md:grid-cols-2">
              <div className="card overflow-hidden p-0">
                <div className="relative h-72 bg-[#0d1730] md:h-80">
                  <Image
                    src="/projects/sentio/sentio-1.png"
                    alt="Sentio printed circuit board layout"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold">Board Layout</h3>
                  <p className="text-sm leading-relaxed" style={{ color: bodyTextColor }}>
                    The current PCB layout brings the sensing, processing, communication, and feedback
                    components into a wearable footprint at a size smaller than 1" x 1.5".
                  </p>
                </div>
              </div>

              <div className="card overflow-hidden p-0">
                <div className="relative h-72 bg-white md:h-80">
                  <Image
                    src="/projects/sentio/sentio-2.png"
                    alt="Sentio electrical schematic"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold">Electrical Schematic</h3>
                  <p className="text-sm leading-relaxed" style={{ color: bodyTextColor }}>
                    The schematic maps how the individual sensor systems connect to the MCU before the design is
                    assembled and tested.
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-8">
              <h3 className="mb-4 text-2xl font-bold">Current Focus</h3>
              <p className="mb-4 leading-relaxed" style={{ color: bodyTextColor }}>
                Sentio is still in active development. The team is working toward an integrated prototype
                that can learn useful patterns while keeping feedback timely and unobtrusive.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li><span className="font-medium">Integrated sensing:</span> combine biometric and motion inputs in one wearable.</li>
                <li><span className="font-medium">Personalized analysis:</span> refine models around each wearer’s baseline.</li>
                <li><span className="font-medium">Haptic feedback:</span> make prompts subtle, immediate, and useful.</li>
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                Sentio is intended to support awareness and habit change, not to diagnose a medical or
                mental health condition.
              </p>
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
            <h2 className="mb-6 text-3xl font-bold">Interested in Sentio?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed" style={{ color: bodyTextColor }}>
              We&apos;re developing Sentio at the intersection of wearable hardware, machine learning, and
              human-centered design. Get in touch if you&apos;d like to collaborate or learn more.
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
