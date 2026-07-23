import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitFork, Star } from "lucide-react";
import { profile } from "../data/resume";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
};

export default function GithubActivity() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?sort=pushed&per_page=6`
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then((data: Repo[]) => {
        if (!cancelled) {
          setRepos(data.filter((r) => !r.name.includes(".github.io")).slice(0, 4));
          setStatus("ok");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "error" || (status === "ok" && repos.length === 0)) return null;

  return (
    <div className="mt-16">
      <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-white/50">
        Latest on GitHub
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {status === "loading"
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass h-28 animate-pulse rounded-2xl" />
            ))
          : repos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass rounded-2xl p-5 transition hover:border-indigo-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-medium text-white">
                    {repo.name}
                  </span>
                  {repo.language && (
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/50">
                      {repo.language}
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-white/50">
                  {repo.description ?? "No description provided."}
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs text-white/40">
                  <span className="flex items-center gap-1">
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} /> {repo.forks_count}
                  </span>
                </div>
              </motion.a>
            ))}
      </div>
    </div>
  );
}
