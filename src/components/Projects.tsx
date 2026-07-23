import { motion } from "framer-motion";
import { FlaskConical, Rocket, ExternalLink } from "lucide-react";
import { projects, type Project } from "../data/resume";
import { SectionHeading } from "./TechStack";
import GithubActivity from "./GithubActivity";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isResearch = project.category === "research";
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`glass group rounded-3xl p-7 transition hover:-translate-y-1 ${
        isResearch
          ? "hover:border-indigo-400/50 hover:shadow-[0_0_40px_-14px_rgba(99,102,241,0.5)]"
          : "hover:border-lime-400/50 hover:shadow-[0_0_40px_-14px_rgba(163,230,53,0.4)]"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
            isResearch
              ? "bg-indigo-500/15 text-indigo-300"
              : "bg-lime-400/15 text-lime-300"
          }`}
        >
          {isResearch ? <FlaskConical size={13} /> : <Rocket size={13} />}
          {isResearch ? "Research" : "Product"}
        </span>
        <span className="font-mono text-xs text-white/40">{project.year}</span>
      </div>

      <h3 className="text-xl font-semibold text-white">{project.title}</h3>

      <ul className="mt-4 space-y-2">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2 text-sm leading-relaxed text-white/60">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/30" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/50"
          >
            {s}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white"
        >
          View <ExternalLink size={13} />
        </a>
      )}
    </motion.article>
  );
}

export default function Projects() {
  const research = projects.filter((p) => p.category === "research");
  const product = projects.filter((p) => p.category === "product");

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Featured Work" title="Research & Projects" />

      <div className="mb-4 flex items-center gap-2">
        <FlaskConical size={16} className="text-indigo-400" />
        <h3 className="font-mono text-sm uppercase tracking-wider text-white/50">
          AI &amp; Research
        </h3>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {research.map((p, i) => (
          <ProjectCard project={p} key={p.title} index={i} />
        ))}
      </div>

      <div className="mb-4 mt-16 flex items-center gap-2">
        <Rocket size={16} className="text-lime-400" />
        <h3 className="font-mono text-sm uppercase tracking-wider text-white/50">
          Engineering &amp; Products
        </h3>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {product.map((p, i) => (
          <ProjectCard project={p} key={p.title} index={i} />
        ))}
      </div>

      <GithubActivity />
    </section>
  );
}
