import { motion } from "framer-motion";
import { Trophy, GraduationCap } from "lucide-react";
import { education, achievement } from "../data/resume";
import { SectionHeading } from "./TechStack";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Background" title="Education & Achievements" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {education.map((ed, i) => (
          <motion.div
            key={ed.school}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-2xl p-6"
          >
            <GraduationCap size={20} className="text-indigo-400" />
            <h3 className="mt-3 font-semibold text-white">{ed.school}</h3>
            <p className="text-sm text-white/50">{ed.detail}</p>
            <p className="mt-2 font-mono text-xs text-white/40">{ed.period}</p>
            <p className="font-mono text-xs text-white/40">{ed.location}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="glass mt-6 flex flex-col items-start gap-4 rounded-3xl border-lime-400/20 p-7 sm:flex-row sm:items-center"
      >
        <div className="rounded-2xl bg-lime-400/15 p-4 text-lime-300">
          <Trophy size={28} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{achievement.title}</h3>
          <p className="text-sm text-white/60">{achievement.description}</p>
          <p className="mt-1 font-mono text-xs text-white/40">
            {achievement.org} · {achievement.year}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
