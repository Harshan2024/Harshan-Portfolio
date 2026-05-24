import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Figma,
  FileCode2,
  Github,
  GraduationCap,
  Presentation,
  Rocket,
  Server,
  Sparkles,
  Trophy,
  WandSparkles,
  Workflow,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export type Project = {
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export type CertificateItem = {
  title: string;
  issuer: string;
  description: string;
  category: "Hackathon Participation" | "Paper Presentation" | "Workshops" | "Prototype & Technical Activities";
  issueDate?: string;
  imageSrc: string;
  downloadHref: string;
  badge: string;
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["C", "Python", "JavaScript", "SQL"]
  },
  {
    title: "Web Development",
    icon: FileCode2,
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"]
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "FastAPI", "Prisma", "PostgreSQL"]
  },
  {
    title: "Tools",
    icon: Workflow,
    skills: ["GitHub", "VS Code", "Figma", "Codex", "Ollama"]
  },
  {
    title: "AI & Emerging Tech",
    icon: BrainCircuit,
    skills: ["Prompt Engineering", "AI-assisted Development", "Machine Learning Basics"]
  }
];

export const participations = [
  {
    title: "100 Days Prototype Development",
    icon: Sparkles,
    points: [
      "Project: Water Quality Testing Kit",
      "Worked on a prototype-based water quality testing solution",
      "Focused on monitoring and testing water parameters"
    ]
  },
  {
    title: "Smart India Hackathon (SIH)",
    icon: Trophy,
    points: ["Participated in SIH", "Reached SPOC level", "Cleared 2 rounds in college level"]
  },
  {
    title: "Thiran Paper Presentation",
    icon: Presentation,
    points: ["Participated in technical paper presentation"]
  },
  {
    title: "KPR College Hackathon",
    icon: Rocket,
    points: ["Participated in collaborative hackathon event"]
  }
];

export const projects: Project[] = [
  {
    title: "Carbon Emission Tracker AI",
    description: "AI-powered carbon emission tracking application with dashboards and analytics.",
    features: [
      "User dashboard",
      "Graph analytics",
      "AI integration",
      "Activity tracking",
      "Responsive modern UI"
    ],
    icon: Sparkles
  },
  {
    title: "Smart Blind Stick",
    description:
      "Assistive technology project for visually impaired individuals using sensors and smart alert systems.",
    features: [
      "Obstacle detection",
      "Smart navigation",
      "Sensor integration",
      "Alert system",
      "Embedded system concepts"
    ],
    icon: Cpu
  },
  {
    title: "Water Quality Testing Kit",
    description:
      "Prototype-based water testing solution focused on monitoring and testing important water parameters.",
    features: [
      "100-day prototype work",
      "Water parameter monitoring",
      "Sensor integration",
      "Quality analysis",
      "Engineering experimentation"
    ],
    icon: Sparkles
  },
  {
    title: "AI Portfolio Assistant",
    description: "Portfolio website integrated with AI chatbot assistant.",
    features: ["Conversational assistant", "Portfolio knowledge base", "Fast UI interactions"],
    icon: Bot
  }
];

export const certifications = [
  {
    title: "LoRaWAN Workshop",
    icon: Cpu,
    points: [
      "Participated in a LoRaWAN workshop",
      "Explored IoT communication concepts",
      "Learned long-range wireless communication",
      "Explored smart device connectivity and embedded communication systems"
    ]
  }
];

export const certificateShowcase: CertificateItem[] = [
  {
    title: "Hackxelerate'26 National Level Hackathon",
    issuer: "KPR Institute of Engineering and Technology",
    description:
      "Hackathon participation certificate recognizing technical participation and collaborative problem solving.",
    category: "Hackathon Participation",
    issueDate: "April 2026",
    imageSrc: "/certificates/kpr-hackathon.jpg",
    downloadHref: "/certificates/kpr-hackathon.jpg",
    badge: "Participation"
  },
  {
    title: "Thiran Paper Presentation",
    issuer: "Thiran Technical Event",
    description:
      "Paper presentation certificate showcasing technical communication, presentation skill, and engineering participation.",
    category: "Paper Presentation",
    imageSrc: "/certificates/certificate-placeholder.svg",
    downloadHref: "/certificates/thiran-paper-presentation.pdf",
    badge: "Paper Presentation"
  },
  {
    title: "LoRaWAN Workshop",
    issuer: "EnthuTech",
    description:
      "Two days industrial training on IoT, long-range communication, smart connectivity, and embedded communication systems.",
    category: "Workshops",
    issueDate: "February 2026",
    imageSrc: "/certificates/lorawan-workshop.jpg",
    downloadHref: "/certificates/lorawan-workshop.jpg",
    badge: "Workshop"
  },
  {
    title: "Water Quality Testing Kit Prototype",
    issuer: "100 Days Prototype Development",
    description: "Prototype development experience focused on monitoring and testing water parameters.",
    category: "Prototype & Technical Activities",
    imageSrc: "/certificates/certificate-placeholder.svg",
    downloadHref: "/certificates/water-quality-testing-kit.pdf",
    badge: "Prototype"
  }
];

export const techIcons = [
  { label: "AI", icon: BrainCircuit },
  { label: "React", icon: Zap },
  { label: "Next", icon: Sparkles },
  { label: "GitHub", icon: Github },
  { label: "Figma", icon: Figma },
  { label: "Code", icon: WandSparkles },
  { label: "SQL", icon: Database },
  { label: "ECE", icon: Cpu }
];
