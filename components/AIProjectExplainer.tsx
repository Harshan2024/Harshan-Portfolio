"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Github,
  Lightbulb,
  Sparkles,
  X
} from "lucide-react";
import { projectExplainers, type ProjectExplainer, type ProjectTabKey } from "@/lib/projectExplainers";

const tabs: ProjectTabKey[] = ["Overview", "Features", "Technologies", "Challenges", "Future Scope"];

function useStreamingText(text: string, speed = 12) {
  const [streamedText, setStreamedText] = useState("");

  useEffect(() => {
    let index = 0;
    const resetTimer = window.setTimeout(() => setStreamedText(""), 0);

    const timer = window.setInterval(() => {
      index += 2;
      setStreamedText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, speed);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearInterval(timer);
    };
  }, [speed, text]);

  return streamedText;
}

function buildExplainerText(project: ProjectExplainer, activeTab: ProjectTabKey) {
  switch (activeTab) {
    case "Features":
      return `AI explainer: ${project.title} includes ${project.features.join(", ")}. These features make the project practical, understandable, and useful for real-world demonstrations.`;
    case "Technologies":
      return `AI explainer: The project can be built using ${project.technologies.join(", ")}. This stack connects engineering fundamentals with modern software and prototype development practices.`;
    case "Challenges":
      return `AI explainer: The important engineering challenges include ${project.challenges.join(", ")}. Solving these improves reliability, usability, and presentation quality.`;
    case "Future Scope":
      return `AI explainer: Future improvements include ${project.futureScope.join(", ")}. The project can grow into a more complete product with stronger analytics, connectivity, and real-world deployment potential.`;
    case "Overview":
    default:
      return `AI explainer: ${project.overview} Problem statement: ${project.problem} Objective: ${project.objective} Implementation process: ${project.implementation}`;
  }
}

function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-zinc-300">
          <CheckCircle2 className="mt-1 shrink-0 text-cyanGlow" size={16} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TabPanel({ project, activeTab }: { project: ProjectExplainer; activeTab: ProjectTabKey }) {
  if (activeTab === "Overview") {
    return (
      <div className="grid gap-4">
        {[
          ["Problem Statement", project.problem],
          ["Objective", project.objective],
          ["Implementation Process", project.implementation],
          ["Real-World Applications", project.applications.join(", ")]
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold text-cyanGlow">{label}</p>
            <p className="mt-2 leading-7 text-zinc-300">{value}</p>
          </div>
        ))}
      </div>
    );
  }

  if (activeTab === "Features") return <DetailList items={project.features} />;
  if (activeTab === "Technologies") return <DetailList items={project.technologies} />;
  if (activeTab === "Challenges") return <DetailList items={project.challenges} />;

  return <DetailList items={project.futureScope} />;
}

export function AIProjectExplainer({
  projectTitle,
  onClose
}: {
  projectTitle: string | null;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<ProjectTabKey>("Overview");
  const [expanded, setExpanded] = useState(false);
  const project = projectTitle ? projectExplainers[projectTitle] : null;

  const explainerText = useMemo(() => {
    if (!project) return "";
    const base = buildExplainerText(project, activeTab);
    return expanded
      ? `${base} Recruiter note: this project shows Harshan's ability to connect problem solving, engineering thinking, software presentation, and practical implementation into one polished portfolio-ready experience.`
      : base;
  }, [activeTab, expanded, project]);

  const streamedText = useStreamingText(explainerText);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-background/[0.88] p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} AI project explainer`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="glass relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl p-5 sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accent}`} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project explainer"
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-cyanGlow/40 hover:text-cyanGlow"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.accent} p-px`}>
                  <div className="relative min-h-72 rounded-3xl bg-background/[0.85] p-6">
                    <div className="absolute -right-16 -top-16 size-52 rounded-full bg-cyanGlow/20 blur-3xl" />
                    <div className="absolute -bottom-20 left-10 size-52 rounded-full bg-violetGlow/20 blur-3xl" />
                    <div className="relative">
                      <span className="inline-flex items-center gap-2 rounded-full border border-cyanGlow/30 bg-cyanGlow/10 px-3 py-1.5 text-sm text-cyanGlow">
                        <Bot size={16} aria-hidden="true" />
                        AI Project Explainer
                      </span>
                      <h3 className="mt-6 font-heading text-3xl font-bold text-white sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 leading-7 text-zinc-300">{project.subtitle}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={project.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cyanGlow px-5 py-3 font-semibold text-background transition hover:scale-[1.02] hover:shadow-glow"
                  >
                    <Github size={18} aria-hidden="true" />
                    GitHub
                  </a>
                  {project.resourceHref ? (
                    <a
                      href={project.resourceHref}
                      download
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-violetGlow/50 hover:bg-violetGlow/15"
                    >
                      <ArrowDownToLine size={18} aria-hidden="true" />
                      {project.resourceLabel}
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-violetGlow/50 hover:bg-violetGlow/15"
                    >
                      <ArrowUpRight size={18} aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              <div>
                <div className="rounded-3xl border border-cyanGlow/20 bg-cyanGlow/[0.06] p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-cyanGlow/10 text-cyanGlow">
                      <Sparkles size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm uppercase text-cyanGlow">Streaming AI Explanation</p>
                      <p className="text-xs text-mutedText">Professional project summary</p>
                    </div>
                  </div>
                  <p className="min-h-44 whitespace-pre-wrap leading-7 text-zinc-200">
                    {streamedText}
                    <span className="typing-caret" />
                  </p>
                  <button
                    type="button"
                    onClick={() => setExpanded((value) => !value)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyanGlow/40 hover:text-cyanGlow"
                  >
                    <Lightbulb size={16} aria-hidden="true" />
                    {expanded ? "Show Shorter Explanation" : "Ask More About Project"}
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        activeTab === tab
                          ? "bg-cyanGlow text-background shadow-glow"
                          : "border border-white/10 bg-white/5 text-zinc-300 hover:border-cyanGlow/35 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="mt-5"
                >
                  <TabPanel project={project} activeTab={activeTab} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
