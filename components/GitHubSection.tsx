"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, GitFork, Github, Star, Users } from "lucide-react";
import Image from "next/image";
import type { GitHubPayload, GitHubRepository } from "@/lib/github";

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 }
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric"
  }).format(new Date(value));
}

function SkeletonCard() {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="h-5 w-2/3 animate-pulse rounded-full bg-white/10" />
      <div className="mt-5 h-4 w-full animate-pulse rounded-full bg-white/10" />
      <div className="mt-3 h-4 w-4/5 animate-pulse rounded-full bg-white/10" />
      <div className="mt-8 flex gap-3">
        <div className="h-8 w-20 animate-pulse rounded-full bg-white/10" />
        <div className="h-8 w-16 animate-pulse rounded-full bg-white/10" />
      </div>
    </div>
  );
}

function RepositoryCard({ repo, index }: { repo: GitHubRepository; index: number }) {
  return (
    <motion.article
      variants={cardVariants}
      transition={{ duration: 0.45, delay: index * 0.04, ease: "easeOut" }}
      whileHover={{ y: -7, scale: 1.01 }}
      className="group relative flex min-h-64 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition hover:border-cyanGlow/40 hover:shadow-glow"
    >
      <div className="absolute -right-16 -top-20 size-44 rounded-full bg-violetGlow/10 blur-3xl transition group-hover:bg-cyanGlow/15" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {repo.isPinned ? (
              <span className="rounded-full border border-cyanGlow/30 bg-cyanGlow/10 px-3 py-1 text-xs font-semibold text-cyanGlow">
                Pinned
              </span>
            ) : null}
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
              Updated {formatDate(repo.updatedAt)}
            </span>
          </div>
          <h3 className="mt-4 font-heading text-xl font-bold text-white">{repo.name}</h3>
        </div>
        <Github className="shrink-0 text-cyanGlow" size={22} aria-hidden="true" />
      </div>

      <p className="relative mt-4 flex-1 leading-7 text-mutedText">
        {repo.description || "A focused GitHub repository from Harshan's development workspace."}
      </p>

      <div className="relative mt-6 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/40 px-3 py-1.5">
          <Code2 size={15} className="text-cyanGlow" aria-hidden="true" />
          {repo.language || "Code"}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/40 px-3 py-1.5">
          <Star size={15} className="text-cyanGlow" aria-hidden="true" />
          {repo.stars}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/40 px-3 py-1.5">
          <GitFork size={15} className="text-cyanGlow" aria-hidden="true" />
          {repo.forks}
        </span>
      </div>

      <a
        href={repo.htmlUrl}
        target="_blank"
        rel="noreferrer"
        className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyanGlow transition hover:text-white"
      >
        View Repository
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </motion.article>
  );
}

export function GitHubSection({ username = "harshan" }: { username?: string }) {
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/github?username=${encodeURIComponent(username)}`, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("GitHub profile is temporarily unavailable.");
        }

        setData((await response.json()) as GitHubPayload);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "GitHub data could not be loaded.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadGitHubData();

    return () => controller.abort();
  }, [username]);

  const repositories = useMemo(() => {
    if (!data) return [];

    const pinnedIds = new Set(data.pinnedRepositories.map((repo) => repo.id));
    const remaining = data.repositories.filter((repo) => !pinnedIds.has(repo.id));

    return [...data.pinnedRepositories, ...remaining].slice(0, 6);
  }, [data]);

  return (
    <motion.div
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06
          }
        }
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
    >
      <div className="mb-7 grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
        <div className="glass rounded-3xl p-7">
          {loading ? (
            <>
              <div className="h-6 w-44 animate-pulse rounded-full bg-white/10" />
              <div className="mt-5 h-10 w-64 animate-pulse rounded-full bg-white/10" />
              <div className="mt-5 h-4 w-full animate-pulse rounded-full bg-white/10" />
            </>
          ) : data ? (
            <>
              <div className="flex items-center gap-4">
                <Image
                  src={data.profile.avatarUrl}
                  alt={`${data.profile.login} GitHub avatar`}
                  width={64}
                  height={64}
                  className="size-16 rounded-2xl border border-cyanGlow/25 bg-white/5"
                />
                <div>
                  <p className="text-sm text-cyanGlow">@{data.profile.login}</p>
                  <h3 className="font-heading text-2xl font-bold text-white">
                    {data.profile.name || data.profile.login}
                  </h3>
                </div>
              </div>
              <p className="mt-5 leading-7 text-mutedText">
                {data.profile.bio || "Dynamic GitHub activity, repositories, and engineering stats."}
              </p>
              <a
                href={data.profile.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyanGlow px-5 py-3 font-semibold text-background transition duration-300 hover:scale-[1.03] hover:shadow-glow"
              >
                <Github size={18} aria-hidden="true" />
                GitHub Profile
              </a>
            </>
          ) : (
            <p className="text-mutedText">{error}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Repositories", value: data?.profile.publicRepos ?? "--", icon: Github },
            { label: "Total Stars", value: data?.stats.totalStars ?? "--", icon: Star },
            { label: "Followers", value: data?.profile.followers ?? "--", icon: Users }
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={cardVariants}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
              >
                <Icon className="text-cyanGlow" size={22} aria-hidden="true" />
                <p className="mt-5 font-heading text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-mutedText">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {data?.stats.topLanguages.length ? (
        <div className="mb-7 flex flex-wrap gap-2">
          {data.stats.topLanguages.map((language) => (
            <span
              key={language}
              className="rounded-full border border-violetGlow/25 bg-violetGlow/10 px-3 py-1.5 text-sm text-violet-100"
            >
              {language}
            </span>
          ))}
        </div>
      ) : null}

      {error && !loading ? (
        <div className="rounded-3xl border border-violetGlow/30 bg-violetGlow/10 p-6 text-zinc-200">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }, (_, index) => <SkeletonCard key={index} />)
          : repositories.map((repo, index) => <RepositoryCard key={repo.id} repo={repo} index={index} />)}
      </div>
    </motion.div>
  );
}
