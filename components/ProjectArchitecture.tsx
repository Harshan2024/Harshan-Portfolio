"use client";

import { motion } from "framer-motion";
import { Cpu, Network, Workflow } from "lucide-react";
import type { ArchitectureFlow } from "@/data/advancedFeatures";

export function ProjectArchitecture({ flows }: { flows: ArchitectureFlow[] }) {
  return (
    <div className="mt-12">
      <div className="mb-7 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-2xl border border-cyanGlow/25 bg-cyanGlow/10 text-cyanGlow">
          <Network size={20} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm uppercase text-cyanGlow">Project Architecture UI</p>
          <h3 className="font-heading text-2xl font-bold text-slate-950">Engineering workflow maps</h3>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {flows.map((flow, flowIndex) => (
          <motion.article
            key={flow.project}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.45, delay: flowIndex * 0.07, ease: "easeOut" }}
            className="glass group overflow-hidden rounded-3xl p-5 hover:border-cyanGlow/35 hover:shadow-glow"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-heading text-xl font-bold text-white">{flow.project}</h4>
                <p className="mt-2 text-sm leading-6 text-mutedText">{flow.summary}</p>
              </div>
              <Cpu className="shrink-0 text-cyanGlow" size={22} aria-hidden="true" />
            </div>

            <div className="relative mt-6 grid gap-3">
              <div className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-cyanGlow via-violetGlow to-transparent opacity-70" />
              {flow.nodes.map((node, index) => (
                <motion.div
                  key={node}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: flowIndex * 0.05 + index * 0.05 }}
                  className="relative flex items-center gap-3"
                >
                  <span className="z-10 grid size-10 shrink-0 place-items-center rounded-full border border-cyanGlow/35 bg-background text-xs font-bold text-cyanGlow shadow-glow">
                    {index + 1}
                  </span>
                  <span className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-zinc-200 transition group-hover:border-cyanGlow/25">
                    {node}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {flow.technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-background/40 px-3 py-1.5 text-xs text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase text-cyanGlow">
              <Workflow size={15} aria-hidden="true" />
              Connected implementation flow
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
