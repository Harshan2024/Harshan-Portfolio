"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, Eye, X } from "lucide-react";
import type { CertificateItem } from "@/lib/data";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function CertificateModal({
  certificate,
  onClose
}: {
  certificate: CertificateItem | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-background/88 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${certificate.title} certificate preview`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="glass relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-3xl p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-2 pb-3">
              <div>
                <p className="text-xs uppercase text-cyanGlow">{certificate.issuer}</p>
                <h3 className="font-heading text-lg font-semibold text-white sm:text-2xl">
                  {certificate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-cyanGlow/40 hover:text-cyanGlow"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[1200/820] max-h-[76vh] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <Image
                src={certificate.imageSrc}
                alt={`${certificate.title} certificate`}
                fill
                sizes="(max-width: 768px) 94vw, 1100px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CertificateCard({
  certificate,
  index,
  onView
}: {
  certificate: CertificateItem;
  index: number;
  onView: (certificate: CertificateItem) => void;
}) {
  return (
    <motion.article
      variants={cardVariants}
      transition={{ duration: 0.46, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl transition hover:border-cyanGlow/40 hover:shadow-glow"
    >
      <div className="absolute -right-20 -top-20 size-52 rounded-full bg-cyanGlow/10 blur-3xl transition group-hover:bg-violetGlow/16" />
      <button
        type="button"
        onClick={() => onView(certificate)}
        className="relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-background/40 text-left"
        aria-label={`View ${certificate.title} certificate fullscreen`}
      >
        <div className="relative aspect-[1200/820] overflow-hidden">
          <Image
            src={certificate.imageSrc}
            alt={`${certificate.title} certificate preview`}
            fill
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 45vw, 370px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-75" />
        </div>
      </button>

      <div className="relative pt-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-cyanGlow/25 bg-cyanGlow/10 px-3 py-1 text-xs font-semibold text-cyanGlow">
            {certificate.badge}
          </span>
          {certificate.issueDate ? (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
              {certificate.issueDate}
            </span>
          ) : null}
        </div>
        <h3 className="font-heading text-xl font-bold text-white">{certificate.title}</h3>
        <p className="mt-2 text-sm font-semibold text-violet-100">{certificate.issuer}</p>
        <p className="mt-3 min-h-20 leading-7 text-mutedText">{certificate.description}</p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onView(certificate)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-cyanGlow/30 bg-cyanGlow/10 px-4 py-2.5 text-sm font-semibold text-cyanGlow transition hover:bg-cyanGlow hover:text-background"
          >
            <Eye size={16} aria-hidden="true" />
            View Fullscreen
          </button>
          <a
            href={certificate.downloadHref}
            download
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-violetGlow/50 hover:bg-violetGlow/15"
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            Download
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function CertificateShowcase({ certificates }: { certificates: CertificateItem[] }) {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const groupedCertificates = certificates.reduce<Record<CertificateItem["category"], CertificateItem[]>>(
    (groups, certificate) => {
      groups[certificate.category] = [...(groups[certificate.category] ?? []), certificate];
      return groups;
    },
    {
      "Hackathon Participation": [],
      "Paper Presentation": [],
      Workshops: [],
      "Prototype & Technical Activities": []
    }
  );

  return (
    <>
      <div className="space-y-12">
        {Object.entries(groupedCertificates).map(([category, categoryCertificates]) =>
          categoryCertificates.length ? (
            <div key={category}>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-cyanGlow/50 to-transparent" />
                <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">{category}</h3>
                <span className="h-px flex-1 bg-gradient-to-l from-violetGlow/50 to-transparent" />
              </div>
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
                className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
              >
                {categoryCertificates.map((certificate, index) => (
                  <CertificateCard
                    key={certificate.title}
                    certificate={certificate}
                    index={index}
                    onView={setActiveCertificate}
                  />
                ))}
              </motion.div>
            </div>
          ) : null
        )}
      </div>

      <CertificateModal certificate={activeCertificate} onClose={() => setActiveCertificate(null)} />
    </>
  );
}
