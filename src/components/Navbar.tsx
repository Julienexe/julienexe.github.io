import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/resume";

const links = [
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-white">
          JP<span className="text-lime-400">.</span>ssonko
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/60 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={profile.cvFile}
            download
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white transition hover:border-lime-400/50 hover:text-lime-300"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="glass rounded-full p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="glass mx-6 flex flex-col gap-4 rounded-2xl p-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-white/80"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.cvFile}
            download
            className="flex items-center gap-2 text-sm font-medium text-lime-300"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
