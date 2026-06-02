"use client";

import { motion } from "framer-motion";
import { FlaskConical, Microscope, Zap } from "lucide-react";
import type { PrototypeLabItem } from "@/data/advancedFeatures";

export function EngineeringPrototypeLab({ items }: { items: PrototypeLabItem[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="glass relative overflow-hidden rounded-3xl p-7"
      >
        <div className="absolute -right-16 -top-16 size-52 rounded-full bg-cyanGlow/[0.12] blur-3xl" />
        <div className="relative">
          <span className="grid size-14 place-items-center rounded-2xl border border-cyanGlow/25 bg-cyanGlow/10 text-cyanGlow">
            <FlaskConical size={25} aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-heading text-3xl font-bold text-white">Engineering Prototype Lab</h3>
          <p className="mt-4 leading-8 text-mutedText">
            A focused showcase of prototype work, embedded thinking, sensor-based experimentation, and practical engineering involvement.
          </p>
          <div className="mt-7 grid gap-3">
            {["Innovation mindset", "Practical testing", "Embedded exposure"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-zinc-200">
                <Zap className="text-cyanGlow" size={17} aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.42, delay: index * 0.06, ease: "easeOut" }}
            whileHover={{ y: -7 }}
            className="glass group rounded-3xl p-6 hover:border-violetGlow/35 hover:shadow-violet"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl border border-violetGlow/25 bg-violetGlow/10 text-violet-200">
                <Microscope size={20} aria-hidden="true" />
              </span>
              <h4 className="font-heading text-lg font-bold text-white">{item.title}</h4>
            </div>
            <p className="mt-4 leading-7 text-mutedText">{item.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-5 grid gap-2">
              {item.highlights.map((highlight) => (
                <div key={highlight} className="rounded-xl bg-background/[0.35] px-3 py-2 text-sm text-zinc-300">
                  {highlight}
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
