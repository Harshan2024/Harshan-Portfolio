export type ProjectTabKey = "Overview" | "Features" | "Technologies" | "Challenges" | "Future Scope";

export type ProjectExplainer = {
  title: string;
  subtitle: string;
  problem: string;
  objective: string;
  overview: string;
  implementation: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  futureScope: string[];
  applications: string[];
  githubHref: string;
  demoHref?: string;
  resourceHref?: string;
  resourceLabel?: string;
  accent: string;
};

export const projectExplainers: Record<string, ProjectExplainer> = {
  "Carbon Emission Tracker AI": {
    title: "Carbon Emission Tracker AI",
    subtitle: "AI-powered sustainability dashboard for activity-based carbon monitoring.",
    problem:
      "Many users understand that daily actions create environmental impact, but they often lack a clear, measurable way to see how activities translate into carbon emissions.",
    objective:
      "Build a modern carbon tracking system that collects user activities, visualizes emission trends, and uses AI-assisted insights to help users make sustainable decisions.",
    overview:
      "This project is designed as a smart environmental impact platform. It tracks user activity, converts behavior into carbon-emission estimates, and presents the result through clean dashboards, graph analytics, and AI-powered summaries. The goal is to make sustainability data understandable, actionable, and visually engaging.",
    implementation:
      "The system can be implemented with a Next.js interface for dashboards, Tailwind CSS for responsive UI, FastAPI for backend processing, PostgreSQL for structured activity records, and AI APIs for insight generation. Users submit or sync activities, the backend organizes data, and the dashboard renders trends through charts and summaries.",
    technologies: ["React", "Next.js", "Tailwind CSS", "AI APIs", "FastAPI", "PostgreSQL"],
    features: [
      "User dashboard for activity tracking",
      "Graph visualization for emissions data",
      "AI integration for insights and recommendations",
      "Activity monitoring and historical analytics",
      "Responsive modern UI for quick interpretation"
    ],
    challenges: [
      "Designing emission calculations in a way users can understand",
      "Presenting analytics without overwhelming the interface",
      "Balancing AI explanations with clear numerical evidence"
    ],
    futureScope: [
      "Add personalized sustainability goals",
      "Integrate location-aware activity suggestions",
      "Generate AI reports for weekly and monthly carbon impact"
    ],
    applications: [
      "Personal sustainability tracking",
      "College environmental awareness programs",
      "Startup dashboards for green behavior analytics"
    ],
    githubHref: "https://github.com/Harshan2024",
    accent: "from-cyanGlow to-emerald-400"
  },
  "Smart Blind Stick": {
    title: "Smart Blind Stick",
    subtitle: "Assistive embedded system for safer navigation and obstacle awareness.",
    problem:
      "Visually impaired users need reliable and affordable support for detecting nearby obstacles and navigating spaces with greater confidence.",
    objective:
      "Create an assistive smart stick that detects obstacles through sensors and alerts the user through simple, immediate feedback mechanisms.",
    overview:
      "Smart Blind Stick is an assistive technology project focused on social impact. It uses embedded-system concepts, obstacle detection, smart navigation ideas, and alert mechanisms to help visually impaired individuals identify risks around them.",
    implementation:
      "The prototype can use Arduino or a similar microcontroller, ultrasonic sensors for distance detection, alert modules for buzzer or vibration feedback, and basic IoT concepts for future connectivity. Sensor readings are processed continuously, and the alert intensity can change based on obstacle distance.",
    technologies: ["Arduino", "Ultrasonic Sensors", "Embedded Systems", "IoT Concepts", "Alert Modules"],
    features: [
      "Obstacle detection using sensors",
      "Smart navigation support",
      "Buzzer or vibration alert system",
      "Embedded systems integration",
      "Practical assistive technology concept"
    ],
    challenges: [
      "Maintaining reliable detection in different environments",
      "Designing alerts that are clear but not distracting",
      "Keeping the prototype lightweight and practical"
    ],
    futureScope: [
      "Add GPS-based location assistance",
      "Use IoT connectivity for emergency alerts",
      "Improve object classification with smarter sensing"
    ],
    applications: [
      "Assistive navigation for visually impaired users",
      "Low-cost accessibility devices",
      "Embedded systems learning and prototyping"
    ],
    githubHref: "https://github.com/Harshan2024",
    resourceHref: "/project-assets/smart-blind-stick.pdf",
    resourceLabel: "Project PDF",
    accent: "from-violetGlow to-cyanGlow"
  },
  "Water Quality Testing Kit": {
    title: "Water Quality Testing Kit",
    subtitle: "100-day prototype for practical water parameter monitoring and quality analysis.",
    problem:
      "Water quality issues can affect health, agriculture, and local environments, but basic parameter testing is not always accessible or easy to interpret.",
    objective:
      "Develop a prototype-based testing kit that monitors important water parameters and supports practical quality analysis through engineering experimentation.",
    overview:
      "This project represents 100 days of prototype development work. The Water Quality Testing Kit focuses on sensor-based water parameter monitoring, quality analysis, and practical engineering implementation. It reflects hands-on experimentation and an innovation mindset.",
    implementation:
      "The prototype can combine sensors for water parameters, embedded processing, calibration steps, and a simple display or data collection workflow. The development process involves testing sensor behavior, observing readings, improving reliability, and presenting the findings clearly.",
    technologies: [
      "Sensors",
      "Embedded Systems",
      "Prototype Development",
      "Water Parameter Monitoring",
      "Engineering Testing"
    ],
    features: [
      "Water parameter monitoring",
      "Quality analysis workflow",
      "Sensor integration",
      "Prototype-based testing process",
      "100-day practical development experience"
    ],
    challenges: [
      "Calibrating sensor readings for practical use",
      "Designing a reliable prototype workflow",
      "Presenting engineering observations clearly"
    ],
    futureScope: [
      "Add dashboard-based data visualization",
      "Connect readings to a mobile or web application",
      "Improve multi-parameter testing accuracy"
    ],
    applications: [
      "Water safety awareness",
      "Environmental engineering projects",
      "College-level prototype demonstrations",
      "Community water testing initiatives"
    ],
    githubHref: "https://github.com/Harshan2024",
    resourceHref: "/project-assets/water-quality-testing-kit.pptx",
    resourceLabel: "Review Slides",
    accent: "from-sky-400 to-violetGlow"
  },
  "AI Portfolio Assistant": {
    title: "AI Portfolio Assistant",
    subtitle: "Conversational portfolio assistant for explaining work, skills, and project context.",
    problem:
      "Recruiters and visitors often need quick, clear answers about a candidate's projects, skills, and experience without searching through every section manually.",
    objective:
      "Create a portfolio experience where an AI assistant can explain project details, guide visitors, and make the portfolio feel interactive and intelligent.",
    overview:
      "AI Portfolio Assistant is designed as an interactive portfolio layer that helps visitors understand Harshan's work through conversational explanations. It connects project context, skill summaries, and recruiter-friendly responses into a more engaging web experience.",
    implementation:
      "The concept can be implemented with a Next.js frontend, structured portfolio data, prompt engineering, and an AI response layer that answers questions using curated project information.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Prompt Engineering", "AI APIs"],
    features: [
      "Conversational assistant experience",
      "Portfolio knowledge base",
      "Project explanation support",
      "Fast and responsive UI",
      "Recruiter-friendly project summaries"
    ],
    challenges: [
      "Keeping AI answers accurate and grounded",
      "Designing a clean assistant interface",
      "Balancing interactivity with performance"
    ],
    futureScope: [
      "Add voice-based portfolio Q&A",
      "Connect live project data",
      "Generate personalized recruiter summaries"
    ],
    applications: [
      "Recruiter portfolio navigation",
      "Personal branding",
      "Interactive developer portfolio experiences"
    ],
    githubHref: "https://github.com/Harshan2024",
    accent: "from-violetGlow to-fuchsia-400"
  }
};
