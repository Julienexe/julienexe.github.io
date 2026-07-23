import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import ParticleField from "./ParticleField";
import { profile } from "../data/resume";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <ParticleField />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />

      <div className="relative mx-auto max-w-6xl px-6 py-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 font-mono text-sm text-lime-400"
        >
          {"// "}AI Researcher &amp; Software Engineer — {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-white/60 sm:text-xl"
        >
          <span className="text-gradient font-medium">{profile.tagline}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            View My Research
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="glass flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:border-lime-400/50"
          >
            <Mail size={16} />
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
