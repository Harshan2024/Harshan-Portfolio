"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X
} from "lucide-react";
import {
  certificateShowcase,
  certifications,
  navItems,
  participations,
  projects,
  skillGroups
} from "@/lib/data";
import { CertificateShowcase } from "@/components/CertificateShowcase";
import { AIProjectExplainer } from "@/components/AIProjectExplainer";
import { AICursor } from "@/components/AICursor";
import { ContactForm } from "@/components/ContactForm";
import { DeveloperConsole } from "@/components/DeveloperConsole";
import { EngineeringPrototypeLab } from "@/components/EngineeringPrototypeLab";
import { GitHubSection } from "@/components/GitHubSection";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ProfileImage } from "@/components/ProfileImage";
import { ProjectArchitecture } from "@/components/ProjectArchitecture";
import { SocialLinks } from "@/components/SocialLinks";
import { architectureFlows, prototypeLabItems } from "@/data/advancedFeatures";
import type { LucideIcon } from "lucide-react";

const profile = {
  name: "Harshan",
  location: "Tuticorin, Tamil Nadu, India",
  college: "Sona College of Technology",
  degree: "B.E. Electronics and Communication Engineering",
  year: "Currently in 2nd Year",
  email: "harshan.email@example.com",
  phone: "+91 00000 00000",
  github: "https://github.com/Harshan2024",
  linkedin: "https://www.linkedin.com/in/harshan-r-a2a200354/"
};

const roles = [
  "AI Enthusiast",
  "Web Developer",
  "Hackathon Participant",
  "ECE Student",
  "Future AI Engineer"
];

const sectionReveal = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
  }
};

function useTyping(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const doneTyping = !deleting && text === current;
    const doneDeleting = deleting && text === "";
    const delay = doneTyping ? 1300 : deleting ? 42 : 76;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }

      if (doneDeleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
        return;
      }

      setText(current.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 18);
  });

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.href.replace("#", ""))];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.18, 0.35, 0.6]
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-4 z-50 border-0 px-4"
    >
      <nav
        className={`mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border px-4 shadow-[0_18px_60px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition duration-300 sm:px-6 ${
          scrolled ? "border-slate-200/70 bg-white/[0.82]" : "border-white/[0.55] bg-white/[0.68]"
        }`}
      >
        <a href="#home" className="group flex items-center gap-3" aria-label="Harshan home">
          <span className="grid size-9 place-items-center rounded-full bg-slate-950 font-heading text-sm font-bold text-white shadow-[0_10px_28px_rgba(15,23,42,0.18)]">
            H
          </span>
          <span className="font-heading text-base font-semibold text-slate-950">Harshan</span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/70 p-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-full px-4 py-2 text-sm text-slate-500 transition hover:text-slate-950"
            >
              {activeSection === item.href.slice(1) ? (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-slate-200"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </div>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.035 }}
          whileTap={{ scale: 0.98 }}
          className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(15,23,42,0.2)] transition hover:bg-slate-800 lg:inline-flex"
        >
          Let&apos;s Talk
          <ArrowRight size={16} aria-hidden="true" />
        </motion.a>

        <motion.button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
          whileTap={{ scale: 0.94 }}
          className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-950 lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </nav>

      <AnimatePresence>
        {open && (
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="mx-auto mb-5 mt-2 max-w-6xl rounded-3xl border border-slate-200 bg-white/[0.92] p-3 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="section-shell mx-auto max-w-7xl scroll-mt-28 px-5 py-16 sm:px-8 lg:py-28"
    >
      <motion.div variants={fadeUp} className="mb-10 max-w-3xl">
        <p className="section-eyebrow mb-4 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{eyebrow}</p>
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">{title}</h2>
      </motion.div>
      {children}
    </motion.section>
  );
}

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="grid size-12 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm">
      <Icon size={22} aria-hidden="true" />
    </div>
  );
}

function Hero() {
  const typedText = useTyping(roles);

  return (
    <section id="home" className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-32 sm:px-8 lg:pt-36">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.12fr_.88fr]">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            <span className="size-2 rounded-full bg-sky-500" />
            AI Engineer Portfolio 2026
          </div>
          <h1 className="max-w-4xl font-heading text-6xl font-semibold leading-[0.95] tracking-tight text-slate-950 sm:text-7xl lg:text-8xl">
            Hi, I&apos;m <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-sky-500 bg-clip-text text-transparent">Harshan</span>
          </h1>
          <p className="mt-7 min-h-8 text-xl font-semibold text-slate-800 sm:text-2xl">
            <span className="typing-caret">{typedText}</span>
          </p>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Electronics and Communication Engineering Student | AI Enthusiast | Web Developer |
            Hackathon Participant
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
            Building modern AI-powered applications and solving real-world problems through
            technology.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white shadow-[0_18px_45px_rgba(15,23,42,0.22)] transition hover:bg-slate-800"
            >
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#resume"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-950 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
              <ArrowDownToLine size={18} aria-hidden="true" />
              Download Resume
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3 font-semibold text-slate-700 transition hover:bg-white hover:text-slate-950"
            >
              Contact Me
            </motion.a>
          </div>

          <SocialLinks profiles={profile} className="mt-6" />
        </motion.div>

        <div className="relative order-1 mx-auto w-full max-w-md lg:order-2">
          <ProfileImage />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="ECE foundation, AI ambition, product mindset.">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="glass rounded-[2rem] p-7 sm:p-9">
          <p className="text-lg leading-8 text-slate-100">
            I am Harshan from Tuticorin, currently pursuing B.E. Electronics and Communication
            Engineering at Sona College of Technology.
          </p>
          <p className="mt-5 leading-8 text-slate-300">
            I am passionate about AI tools, web development, modern technologies, and innovative
            problem-solving. I actively participate in hackathons, paper presentations, and technical
            competitions to improve my practical knowledge, teamwork, and development skills.
          </p>
          <p className="mt-5 leading-8 text-slate-300">
            I enjoy building modern applications and exploring AI-powered software development.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {[
            ["Native", profile.location],
            ["College", profile.college],
            ["Degree", profile.degree],
            ["Current Year", "2nd Year"]
          ].map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-slate-200 bg-white/[0.82] p-5 shadow-sm backdrop-blur">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <p className="mt-2 font-heading text-lg font-semibold text-slate-950">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Learning electronics, code, and intelligent systems.">
      <div className="relative max-w-4xl">
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyanGlow via-violetGlow to-transparent" />
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative pl-16"
        >
          <span className="absolute left-0 top-1 grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-950 shadow-sm">
            <GraduationCap size={20} aria-hidden="true" />
          </span>
          <div className="glass rounded-[2rem] p-7">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-300">{profile.year}</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold text-white">{profile.college}</h3>
            <p className="mt-3 text-slate-300">{profile.degree}</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="A practical stack for AI-powered products.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -8 }}
            className="glass group rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-slate-300"
          >
            <IconBadge icon={group.icon} />
            <h3 className="mt-5 font-heading text-xl font-semibold text-white">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition group-hover:bg-white/[0.08]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Technical participation with real momentum.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {participations.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8 }}
            className="glass rounded-[2rem] p-6 transition hover:-translate-y-1"
          >
            <IconBadge icon={item.icon} />
            <h3 className="mt-5 font-heading text-xl font-semibold text-white">{item.title}</h3>
            <ul className="mt-5 space-y-3">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <CheckCircle2 className="mt-1 shrink-0 text-sky-300" size={16} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <Section id="projects" eyebrow="Projects" title="Polished ideas built for real-world impact.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -10 }}
            onClick={() => setActiveProject(project.title)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveProject(project.title);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open AI explainer for ${project.title}`}
            className={`group relative cursor-pointer overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/[0.82] p-7 text-left shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl outline-none transition focus:border-sky-300 ${index === 0 ? "lg:col-span-2" : ""}`}
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
            <div className="absolute -right-16 -top-16 size-44 rounded-full bg-sky-200/30 blur-3xl transition group-hover:bg-violet-200/35" />
            <IconBadge icon={project.icon} />
            <h3 className="mt-6 font-heading text-3xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                >
                  {feature}
                </span>
              ))}
            </div>
            <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition group-hover:text-sky-600">
              Open AI Explainer
              <ArrowRight size={16} aria-hidden="true" />
            </div>
          </motion.article>
        ))}
      </div>
      <AIProjectExplainer
        key={activeProject ?? "closed-project-explainer"}
        projectTitle={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <ProjectArchitecture flows={architectureFlows} />
    </Section>
  );
}

function PrototypeLabSection() {
  return (
    <Section id="prototype-lab" eyebrow="Prototype Lab" title="Engineering Prototype Lab">
      <EngineeringPrototypeLab items={prototypeLabItems} />
    </Section>
  );
}

function DeveloperConsoleSection() {
  return (
    <Section id="developer-console" eyebrow="Console" title="Developer Console">
      <DeveloperConsole />
    </Section>
  );
}

function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Courses that strengthen the build pipeline.">
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="glass rounded-3xl p-6"
          >
            <IconBadge icon={cert.icon} />
            <h3 className="mt-5 font-heading text-xl font-semibold text-white">{cert.title}</h3>
            <ul className="mt-5 space-y-3">
              {cert.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="shrink-0 text-cyanGlow" size={16} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function CertificatesShowcaseSection() {
  return (
    <Section id="certificate-showcase" eyebrow="Certificates" title="Certificates & Achievements">
      <CertificateShowcase certificates={certificateShowcase} />
    </Section>
  );
}

function GithubIntegration() {
  return (
    <Section id="github" eyebrow="GitHub" title="Live engineering activity from GitHub.">
      <GitHubSection username="Harshan2024" />
    </Section>
  );
}

function Resume() {
  return (
    <Section id="resume" eyebrow="Resume" title="A focused snapshot for recruiters and teams.">
      <div className="glass grid gap-8 rounded-3xl p-7 sm:p-9 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase text-cyanGlow">Resume Preview</p>
          <h3 className="mt-3 font-heading text-3xl font-bold text-white">Harshan</h3>
          <p className="mt-3 text-zinc-300">{profile.degree}</p>
          <p className="mt-2 text-slate-300">{profile.college}</p>
          <a
            href="/Harshan-Resume.pdf"
            download
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyanGlow px-6 py-3 font-semibold text-background transition hover:scale-[1.03] hover:shadow-glow"
          >
            <ArrowDownToLine size={18} aria-hidden="true" />
            Download Resume
          </a>
        </div>
        <div className="grid gap-3">
          {["AI-powered apps", "Modern web development", "Hackathon participation", "ECE fundamentals"].map(
            (item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-zinc-200">
                {item}
              </div>
            )
          )}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something intelligent.">
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="glass rounded-3xl p-7">
          <div className="space-y-5">
            {[
              { label: profile.email, icon: Mail },
              { label: profile.phone, icon: Phone },
              { label: profile.github, icon: Github },
              { label: profile.linkedin, icon: Linkedin },
              { label: profile.location, icon: MapPin }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 text-zinc-300">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-cyanGlow">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="break-all">{item.label}</span>
                </div>
              );
            })}
          </div>
          <SocialLinks profiles={profile} className="mt-7" />
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 px-5 py-10 backdrop-blur sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-xl font-semibold text-slate-950">Harshan</p>
          <p className="mt-2 text-sm text-slate-600">Designed & Developed by Harshan</p>
          <p className="mt-2 text-sm text-slate-500">© 2026 Harshan. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 hover:text-slate-950">
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <SocialLinks profiles={profile} compact />
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Harshan"
            className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-sky-300 hover:text-sky-600"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Portfolio() {
  return (
    <>
      <ParticleBackground />
      <AICursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <PrototypeLabSection />
        <DeveloperConsoleSection />
        <GithubIntegration />
        <Certifications />
        <CertificatesShowcaseSection />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
