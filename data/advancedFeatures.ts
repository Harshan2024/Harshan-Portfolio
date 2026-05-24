export type ArchitectureFlow = {
  project: string;
  summary: string;
  nodes: string[];
  technologies: string[];
};

export type PrototypeLabItem = {
  title: string;
  description: string;
  tags: string[];
  highlights: string[];
};

export const architectureFlows: ArchitectureFlow[] = [
  {
    project: "Carbon Emission Tracker AI",
    summary: "Activity data moves through AI processing into structured storage and visual dashboards.",
    nodes: [
      "User Activity Input",
      "AI Processing",
      "Database Storage",
      "Dashboard Analytics",
      "Graph Visualization"
    ],
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "AI APIs", "Tailwind CSS"]
  },
  {
    project: "Smart Blind Stick",
    summary: "Sensor signals are processed by embedded logic and converted into navigation alerts.",
    nodes: [
      "Ultrasonic Sensors",
      "Obstacle Detection",
      "Embedded Processing",
      "Alert System",
      "Navigation Assistance"
    ],
    technologies: ["Arduino", "Sensors", "Embedded Systems", "IoT Concepts", "Alert Modules"]
  },
  {
    project: "Water Quality Testing Kit",
    summary: "Water sensor inputs are collected, analyzed, and refined through prototype testing.",
    nodes: [
      "Sensor Inputs",
      "Water Parameter Analysis",
      "Monitoring System",
      "Prototype Workflow",
      "Data Collection"
    ],
    technologies: ["Sensors", "Prototype Testing", "Embedded Systems", "Data Collection", "Quality Analysis"]
  }
];

export const prototypeLabItems: PrototypeLabItem[] = [
  {
    title: "Water Quality Testing Kit",
    description: "Prototype work focused on water parameter monitoring, sensor integration, and quality analysis.",
    tags: ["100-day prototype", "Sensors", "Water testing"],
    highlights: ["Parameter monitoring", "Prototype workflow", "Engineering experimentation"]
  },
  {
    title: "Smart Blind Stick",
    description: "Assistive embedded system concept using obstacle detection and smart alert mechanisms.",
    tags: ["Embedded systems", "Assistive tech", "Sensors"],
    highlights: ["Obstacle detection", "Alert system", "Navigation support"]
  },
  {
    title: "LoRaWAN Workshop Experience",
    description: "Industrial training exposure to IoT communication and long-range wireless connectivity.",
    tags: ["LoRaWAN", "IoT", "Wireless"],
    highlights: ["Long-range communication", "Smart connectivity", "Device networking"]
  },
  {
    title: "Embedded System Experiments",
    description: "Hands-on engineering exploration with microcontrollers, sensors, and practical circuits.",
    tags: ["ECE", "Microcontrollers", "Hardware"],
    highlights: ["Hardware logic", "Signal handling", "Testing mindset"]
  },
  {
    title: "Sensor-based Projects",
    description: "Practical project experience connecting physical inputs to useful software or device behavior.",
    tags: ["Sensors", "Prototyping", "Analysis"],
    highlights: ["Input collection", "Real-world data", "System feedback"]
  }
];

export const terminalResponses: Record<string, string> = {
  about:
    "Harshan is an ECE student from Tuticorin focused on AI tools, web development, hackathons, and practical engineering projects.",
  skills:
    "Core stack: C, Python, JavaScript, SQL, React, Next.js, Tailwind CSS, Node.js, FastAPI, Prisma, PostgreSQL, GitHub, Figma, Codex, and Ollama.",
  projects:
    "Featured projects: Carbon Emission Tracker AI, Smart Blind Stick, Water Quality Testing Kit, and AI Portfolio Assistant.",
  resume: "Resume is available from the Resume section. Use the Download Resume button for the PDF.",
  contact: "Contact details and the message form are available in the Contact section.",
  certifications:
    "Certificates include LoRaWAN Workshop, Hackathon Participation, Thiran Paper Presentation, and prototype activities.",
  "prototype-lab":
    "Engineering Prototype Lab highlights Water Quality Testing Kit, Smart Blind Stick, LoRaWAN exposure, embedded experiments, and sensor-based projects."
};
