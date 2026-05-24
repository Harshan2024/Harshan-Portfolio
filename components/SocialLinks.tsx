"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

export type SocialProfile = {
  github: string;
  linkedin: string;
};

const socialItems = [
  {
    label: "GitHub",
    key: "github",
    icon: FaGithub
  },
  {
    label: "LinkedIn",
    key: "linkedin",
    icon: FaLinkedinIn
  }
] as const;

export function SocialLinks({
  profiles,
  className = "",
  compact = false
}: {
  profiles: SocialProfile;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialItems.map((item) => {
        const Icon = item.icon;

        return (
          <motion.a
            key={item.key}
            href={profiles[item.key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open Harshan's ${item.label} profile`}
            whileHover={{ y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:text-slate-950 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)] ${
              compact ? "size-11" : "h-12 px-5"
            }`}
          >
            <Icon className="text-slate-950 transition group-hover:text-sky-600" size={compact ? 18 : 20} aria-hidden="true" />
            {!compact ? <span className="text-sm font-semibold">{item.label}</span> : null}
          </motion.a>
        );
      })}
    </div>
  );
}
