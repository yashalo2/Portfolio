// portfolioStore.js
export const DEFAULT_PROFILE = {
  name: "Yasin Shalo",
  role: "Full-Stack & AI Engineer",
  availability: "Available for Full-Stack & AI Engineering Roles",
  bio: "I specialize in designing end-to-end software platforms—from high-concurrency Java & Spring Boot microservices and Python AI pipelines to responsive React & modern JavaScript interfaces packaged cleanly in Docker containers.",
  email: "alex.mercer@devportfolio.io",
  location: "Available Worldwide • Remote & On-Site",
  portraitUrl: "50082823-removebg-preview.png",
};

export const DEFAULT_EXPERIENCE = [
  {
    id: "exp-1",
    role: "Full-Stack & AI Software Engineer",
    period: "2024 — Present",
    company: "Enterprise Cloud & FinTech Systems",
    description:
      "Architected AI-driven financial risk scoring services in Python paired with React analytics dashboards and Dockerized Spring Boot microservices.",
    dotColor: "#06b6d4",
  },
  {
    id: "exp-2",
    role: "Backend & Distributed Systems Developer",
    period: "2022 — 2024",
    company: "Smart Infrastructure & IoT Platforms",
    description:
      "Engineered real-time telemetry and reservation backends using Java, Spring Boot, and Node.js WebSockets serving thousands of concurrent device events.",
    dotColor: "#6366f1",
  },
  {
    id: "exp-3",
    role: "Frontend & Web Application Developer",
    period: "2020 — 2022",
    company: "Digital Commerce & Interactive Portals",
    description:
      "Built responsive, high-conversion web applications using semantic HTML5, modern CSS3, JavaScript (ES6+), and React.",
    dotColor: "#10b981",
  },
];

export const DEFAULT_MESSAGES = [
  {
    id: "msg-101",
    name: "Sarah Jenkins",
    email: "s.jenkins@finovate-labs.io",
    topic: "AI & Python Data Engineering",
    message:
      "Hi Yasin! We saw your SentinelAI fraud detection pipeline and would love to discuss a consulting engagement for our real-time payment scoring engine.",
    createdAt: "2026-12-03T10:15:00Z",
    read: false,
    starred: true,
  },
  {
    id: "msg-102",
    name: "Dawit Bekele",
    email: "dawit@cloudscale.et",
    topic: "Full-Stack Web Application",
    message:
      "Hello, we are looking for a full-stack engineer experienced with React, Spring Boot, and Docker to lead our logistics portal rebuild. Are you available next month?",
    createdAt: "2026-12-02T16:40:00Z",
    read: true,
    starred: false,
  },
];

const KEYS = {
  PROFILE: "portfolio_admin_profile_v1",
  TECH_STACK: "portfolio_admin_tech_v1",
  EXPERIENCE: "portfolio_admin_exp_v1",
  MESSAGES: "portfolio_admin_messages_v1",
};

export function loadPortfolioData(initialTechStack) {
  try {
    const profile =
      JSON.parse(localStorage.getItem(KEYS.PROFILE)) || DEFAULT_PROFILE;
    const techStack =
      JSON.parse(localStorage.getItem(KEYS.TECH_STACK)) || initialTechStack;
    const experience =
      JSON.parse(localStorage.getItem(KEYS.EXPERIENCE)) || DEFAULT_EXPERIENCE;
    const messages =
      JSON.parse(localStorage.getItem(KEYS.MESSAGES)) || DEFAULT_MESSAGES;

    return { profile, techStack, experience, messages };
  } catch {
    return {
      profile: DEFAULT_PROFILE,
      techStack: initialTechStack,
      experience: DEFAULT_EXPERIENCE,
      messages: DEFAULT_MESSAGES,
    };
  }
}

export function saveProfile(profile) {
  localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
}

export function saveTechStack(techStack) {
  localStorage.setItem(KEYS.TECH_STACK, JSON.stringify(techStack));
}

export function saveExperience(experience) {
  localStorage.setItem(KEYS.EXPERIENCE, JSON.stringify(experience));
}

export function saveMessages(messages) {
  localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
}
