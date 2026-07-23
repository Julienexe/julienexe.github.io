import { motion } from "framer-motion";
import { Brain, Server, Smartphone, Cloud } from "lucide-react";
import { techStack } from "../data/resume";

const icons = [Brain, Server, Smartphone, Cloud];

const sizeClasses: Record<string, string> = {
  lg: "md:col-span-2 md:row-span-2",
  md: "md:col-span-2",
  sm: "md:col-span-1",
};

export default function TechStack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Capabilities" title="The Tech Stack" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
        {techStack.map((box, i) => {
          const Icon = icons[i];
          return (
            <motion.div
              key={box.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`glass group relative overflow-hidden rounded-3xl p-6 transition hover:border-lime-400/40 hover:shadow-[0_0_40px_-12px_rgba(163,230,53,0.35)] ${sizeClasses[box.size]}`}
            >
              <div className="mb-4 inline-flex rounded-2xl bg-white/5 p-3 text-lime-400 transition group-hover:text-indigo-400">
                <Icon size={box.size === "lg" ? 32 : 24} />
              </div>
              <h3 className="text-xl font-semibold text-white">{box.title}</h3>
              <p className="mt-2 text-sm text-white/50">{box.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {box.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-white/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <p className="font-mono text-sm text-indigo-400">{"// "}{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
    </motion.div>
  );
}
