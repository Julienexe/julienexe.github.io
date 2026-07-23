import { motion } from "framer-motion";
import { experience } from "../data/resume";
import { SectionHeading } from "./TechStack";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Career" title="Experience Timeline" />

      <div className="relative border-l border-white/10 pl-8">
        {experience.map((job, i) => (
          <motion.div
            key={job.org}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-12 last:mb-0"
          >
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-3 w-3 rounded-full bg-lime-400 shadow-[0_0_12px_2px_rgba(163,230,53,0.6)]" />
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{job.org}</h3>
                <span className="font-mono text-xs text-white/40">{job.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-indigo-300">{job.role}</p>
              <ul className="mt-4 space-y-2">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm text-white/60">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/30" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
