"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export function ProfileImage() {
  const reduceMotion = useReducedMotion();
  const [imageReady, setImageReady] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute inset-8 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="absolute -right-6 top-14 size-40 rounded-full bg-violet-200/40 blur-3xl" />

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.02 }}
        className="glow-ring relative mx-auto aspect-square max-w-[22rem] overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/80 p-2 shadow-[0_30px_90px_rgba(15,23,42,0.16)] backdrop-blur-2xl sm:max-w-[25rem]"
      >
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white via-sky-100 to-violet-100 opacity-90" />
        <div className="relative h-full overflow-hidden rounded-[2rem] border border-white bg-slate-100">
          {imageReady ? (
            <Image
              src="/profile-photo.jpg"
              alt="Harshan profile photo"
              fill
              priority
              sizes="(max-width: 640px) 82vw, (max-width: 1024px) 42vw, 400px"
              className="object-cover object-[50%_45%] transition duration-500 hover:scale-105"
              onError={() => setImageReady(false)}
            />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-slate-100 to-sky-100 text-center">
              <div>
                <p className="font-heading text-6xl font-bold text-slate-950">H</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">Profile Photo</p>
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-t from-slate-950/10 via-transparent to-white/10" />
        </div>
      </motion.div>
    </motion.div>
  );
}
