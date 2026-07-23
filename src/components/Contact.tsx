import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { profile } from "../data/resume";
import { SectionHeading } from "./TechStack";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Let's Talk" title="Get In Touch" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-8 sm:p-12"
      >
        <p className="max-w-lg text-white/60">
          Open to opportunities in AI research, full-stack engineering, and
          products that need both. Reach out and let's build something.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ContactLink icon={Mail} label={profile.email} href={`mailto:${profile.email}`} />
          <ContactLink icon={Phone} label={profile.phone} href={`tel:${profile.phone.replace(/\s+/g, "")}`} />
          <ContactLink icon={GithubIcon} label="github.com/Julienexe" href={profile.github} external />
          <ContactLink icon={LinkedinIcon} label="LinkedIn Profile" href={profile.linkedin} external />
        </div>
      </motion.div>
    </section>
  );
}

function ContactLink({
  icon: Icon,
  label,
  href,
  external,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:border-lime-400/40 hover:text-white"
    >
      <Icon size={17} className="text-indigo-400" />
      {label}
    </a>
  );
}
