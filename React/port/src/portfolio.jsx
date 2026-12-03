import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Copy,
  Cpu,
  Expand,
  Globe,
  Layers,
  Mail,
  MailDot,
  MailDotIcon,
  MapPin,
  Moon,
  MoveDiagonalIcon,
  MoveDownRightIcon,
  Pause,
  Play,
  Send,
  Server,
  ShieldCheck,
  Sliders,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactIcon from "./assets/atom.png";
import css from "./assets/css-3.png";
import developer from "./assets/developer.png";
import docker from "./assets/docker.png";
import html from "./assets/html-5-logo.png";
import script from "./assets/java.png";
import node from "./assets/node.png";
import program from "./assets/program.png";
import python from "./assets/python.png";

// 9 Core Technologies and their matched production projects
const TECH_STACK_DATA = [
  {
    id: "python",
    name: "Python",
    icon: python,
    category: "AI, ML & Data Pipelines",
    level: "95%",
    accentColor: "#38bdf8",
    tagline: "Predictive modeling, anomaly detection & async APIs",
    project: {
      title: "SentinelAI — Real-Time Financial Fraud & Anomaly Engine",
      summary:
        "High-throughput machine learning inference pipeline built in Python (FastAPI + scikit-learn) analyzing live transaction streams to flag behavioral anomalies in under 35ms.",
      metrics: "99.4% Precision • 32ms Avg Inference",
      tags: ["Python", "FastAPI", "scikit-learn", "Pandas", "Redis"],
      highlights: [
        "Trained ensemble Isolation Forest & XGBoost classifiers on 1.2M+ labeled transaction records.",
        "Built asynchronous FastAPI inference endpoints with automatic feature extraction and drift alerts.",
        "Reduced false-positive transaction blocks by 38% across simulated payment workloads.",
      ],
    },
  },
  {
    id: "docker",
    name: "Docker",
    icon: docker,
    category: "Containerization & DevOps",
    level: "92%",
    accentColor: "#0ea5e9",
    tagline: "Multi-stage builds, Compose orchestration & CI/CD",
    project: {
      title:
        "CloudForge — Multi-Service Microservice Mesh & Zero-Downtime Stack",
      summary:
        "Production-ready containerized architecture packaging Spring Boot APIs, Python ML workers, React frontends, and PostgreSQL into hardened multi-stage Docker images.",
      metrics: "72% Smaller Images • <15s Rollouts",
      tags: ["Docker", "Docker Compose", "Nginx", "GitHub Actions", "Linux"],
      highlights: [
        "Engineered distroless multi-stage Dockerfiles cutting container image footprints from 840MB to 210MB.",
        "Configured isolated internal bridge networks, healthchecks, and automated rolling deployments.",
        "Standardized one-command local & staging environments for full-stack engineering teams.",
      ],
    },
  },
  {
    id: "springboot",
    name: "Spring Boot",
    icon: "Springboot--Streamline-Simple-Icons.svg",
    category: "Enterprise Backend Framework",
    level: "93%",
    accentColor: "#10b981",
    tagline: "Resilient REST APIs, Spring Security & JPA microservices",
    project: {
      title: "NexusCore — Distributed FinTech Ledger & Settlement API",
      summary:
        "Fault-tolerant Spring Boot 3 microservice platform handling multi-currency wallet transfers, idempotent payment webhooks, and JWT role-based access control.",
      metrics: "4,500+ Req/Sec • ACID Compliant",
      tags: ["Spring Boot", "Java", "Spring Security", "PostgreSQL", "Kafka"],
      highlights: [
        "Implemented idempotent double-entry ledger transactions with pessimistic locking and audit trails.",
        "Secured endpoints via stateless OAuth2 / JWT filters and granular role-based permissions.",
        "Integrated OpenAPI/Swagger documentation and Micrometer telemetry metrics.",
      ],
    },
  },
  {
    id: "java",
    name: "Java",
    icon: program,
    category: "Core Systems & Concurrency",
    level: "94%",
    accentColor: "#f59e0b",
    tagline: "High-concurrency JVM architecture & distributed scheduling",
    project: {
      title: "AeroGrid — Smart Transit & Fleet Dispatch Engine",
      summary:
        "Multi-threaded Java 21 backend processing live GPS telemetry from thousands of connected vehicles to optimize dynamic routing and arrival predictions.",
      metrics: "10k+ Concurrent Streams • <18ms Latency",
      tags: [
        "Java 21",
        "Virtual Threads",
        "WebSockets",
        "Spatial Index",
        "Maven",
      ],
      highlights: [
        "Leveraged Java 21 Virtual Threads to handle 10,000+ simultaneous telemetry socket connections.",
        "Designed spatial R-tree geofencing algorithms for instant route deviation detection.",
        "Achieved 99.98% uptime under sustained peak-hour load testing.",
      ],
    },
  },
  {
    id: "react",
    name: "React",
    icon: ReactIcon,
    category: "Modern Frontend Architecture",
    level: "96%",
    accentColor: "#06b6d4",
    tagline: "Component systems, real-time state & interactive dashboards",
    project: {
      title: "PulseBoard — Interactive AI & Cloud Telemetry Command Center",
      summary:
        "Responsive single-page React application visualizing live microservice health, ML prediction confidence, and interactive drill-down logs in real time.",
      metrics: "99 Lighthouse Score • 60 FPS UI",
      tags: ["React", "JavaScript ES6+", "CSS3 Grid", "WebSockets", "Hooks"],
      highlights: [
        "Architected modular custom hooks for debounced search, live socket streams, and optimistic updates.",
        "Built accessible keyboard-navigable data tables and interactive filter drawers.",
        "Reduced initial bundle load time by 46% via route-level code splitting and memoization.",
      ],
    },
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: node,
    category: "Event-Driven Backend & Realtime",
    level: "91%",
    accentColor: "#84cc16",
    tagline: "Event-driven APIs, WebSocket hubs & microservice gateways",
    project: {
      title: "SyncWave — Real-Time Collaborative Workspace & Event Gateway",
      summary:
        "Low-latency Node.js and Socket.io backend powering live multi-user document cursors, instant notifications, and API rate-limiting across microservices.",
      metrics: "Sub-20ms Sync • 50k Msg/Min",
      tags: ["Node.js", "Express", "Socket.io", "Redis Pub/Sub", "JWT"],
      highlights: [
        "Scaled horizontal WebSocket clusters seamlessly using Redis Pub/Sub adapter channels.",
        "Implemented token-bucket rate limiting and structured request tracing middleware.",
        "Designed clean REST & event-driven webhook pipelines for third-party integrations.",
      ],
    },
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: script,
    category: "Full-Stack Language & ES6+",
    level: "97%",
    accentColor: "#eab308",
    tagline: "Async patterns, DOM engineering & interactive visualizations",
    project: {
      title: "AlgoCanvas — Interactive Data Structures & Pathfinding Studio",
      summary:
        "Zero-dependency vanilla ES6+ JavaScript interactive simulation engine rendering real-time graph traversal, sorting algorithms, and physics collisions at 60 FPS.",
      metrics: "Zero Dependencies • 60 FPS Canvas",
      tags: ["JavaScript ES6+", "HTML5 Canvas", "Web Workers", "Algorithms"],
      highlights: [
        "Offloaded heavy pathfinding computations to Web Workers so UI animations never drop frames.",
        "Created step-by-step execution playback controls with live time-complexity counters.",
        "Supports both desktop pointer gestures and mobile touch scrubbing.",
      ],
    },
  },
  {
    id: "html5",
    name: "HTML5",
    icon: html,
    category: "Semantic Web & Accessibility",
    level: "98%",
    accentColor: "#f97316",
    tagline: "WCAG AA accessibility, SEO architecture & Canvas/SVG",
    project: {
      title: "CivicPortal — Accessible Digital Public Services & Booking Hub",
      summary:
        "Semantic HTML5 web platform engineered for universal screen-reader accessibility, instant offline-first form recovery, and 100/100 SEO & Accessibility audits.",
      metrics: "100/100 Accessibility • <0.6s FCP",
      tags: ["HTML5", "ARIA / WCAG", "PWA", "LocalStorage", "SVG"],
      highlights: [
        "Structured semantic landmarks, ARIA live regions, and native form validation for assistive devices.",
        "Built offline draft persistence so users never lose multi-step application progress on unstable networks.",
        "Achieved perfect 100 scores across Lighthouse Performance, Accessibility, and SEO.",
      ],
    },
  },
  {
    id: "css3",
    name: "CSS3",
    icon: css,
    category: "UI Systems, Grid & Motion",
    level: "95%",
    accentColor: "#3b82f6",
    tagline: "Fluid Grid/Flexbox layouts, glassmorphism & GPU animations",
    project: {
      title: "LuminaUI — Adaptive Design System & Responsive Component Kit",
      summary:
        "Pure CSS3 design architecture featuring hardware-accelerated 3D transforms, fluid clamp() typography, and seamless dark/light custom property tokens.",
      metrics: "Zero Layout Shift • Fluid Mobile-First",
      tags: ["CSS3", "CSS Variables", "CSS Grid", "Flexbox", "Keyframe Motion"],
      highlights: [
        "Crafted GPU-composited transform & opacity keyframe animations with zero CLS (Cumulative Layout Shift).",
        "Designed fluid responsive breakpoints from 320px mobile viewports up to 4K ultrawide displays.",
        "Built reusable glassmorphic surface tokens with adaptive contrast ratios.",
      ],
    },
  },
];

// Pure Custom CSS Stylesheet injected cleanly for self-contained execution
const PURE_CSS_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    width: 100%;
    min-height: 100vh;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }

  html {
    scroll-behavior: smooth;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  .portfolio-root {
    --bg-primary: #f8fafc;
    --bg-surface: rgba(255, 255, 255, 0.85);
    --bg-surface-solid: #ffffff;
    --bg-subtle: rgba(226, 232, 240, 0.72);
    --bg-input: rgba(255, 255, 255, 0.94);
    --text-primary: #0f172a;
    --text-secondary: #475569;
    --text-muted: #64748b;
    --border-color: rgba(15, 23, 42, 0.11);
    --border-strong: rgba(6, 182, 212, 0.48);
    --accent-cyan: #0891b2;
    --accent-cyan-bright: #06b6d4;
    --accent-indigo: #4f46e5;
    --accent-emerald: #059669;
    --grid-line: rgba(15, 23, 42, 0.045);
    --shadow-card: 0 12px 30px -8px rgba(15, 23, 42, 0.09);
    --portrait-shadow: drop-shadow(0 16px 28px rgba(15, 23, 42, 0.35));

    width: 100%;
    min-height: 100vh;
    margin: 0;
    padding: 0;
    background-color: var(--bg-primary);
    color: var(--text-primary);
    background-image:
      linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
    background-size: 48px 48px;
    transition: background-color 0.35s ease, color 0.35s ease;
    position: relative;
    overflow-x: hidden;
  }

  .portfolio-root.theme-dark {
    --bg-primary: #090d16;
    --bg-surface: rgba(16, 23, 38, 0.78);
    --bg-surface-solid: #101726;
    --bg-subtle: rgba(255, 255, 255, 0.06);
    --bg-input: rgba(9, 13, 22, 0.75);
    --text-primary: #f1f5f9;
    --text-secondary: #cbd5e1;
    --text-muted: #94a3b8;
    --border-color: rgba(255, 255, 255, 0.1);
    --border-strong: rgba(34, 211, 238, 0.45);
    --accent-cyan: #22d3ee;
    --accent-cyan-bright: #06b6d4;
    --accent-indigo: #818cf8;
    --accent-emerald: #34d399;
    --grid-line: rgba(255, 255, 255, 0.025);
    --shadow-card: 0 16px 38px -10px rgba(0, 0, 0, 0.65);
    --portrait-shadow: drop-shadow(0 16px 32px rgba(0, 0, 0, 0.85));
  }

  .mono {
    font-family: 'JetBrains Mono', monospace;
  }

  /* Ambient Orbs */
  .ambient-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(130px);
    pointer-events: none;
    z-index: 0;
  }
  .orb-left {
    top: -140px;
    left: 12%;
    width: 420px;
    height: 420px;
    background: rgba(6, 182, 212, 0.14);
  }
  .orb-right {
    top: 22%;
    right: 8%;
    width: 380px;
    height: 380px;
    background: rgba(99, 102, 241, 0.14);
  }

  /* Full-Screen Edge-to-Edge Container */
  .container {
    position: relative;
    width: 100%;
    max-width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
  }

  /* Header */
  .site-header {
    position: sticky;
    top: 0;
    width: 100%;
    z-index: 40;
    background: var(--bg-surface);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border-color);
    transition: background-color 0.35s ease, border-color 0.35s ease;
  }
  .header-inner {
    height: 68px;
    width: 100%;
    padding: 0 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .brand-link {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    text-decoration: none;
    color: inherit;
  }
  .brand-avatar {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: linear-gradient(135deg, #22d3ee, #6366f1);
    padding: 2px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 14px rgba(6, 182, 212, 0.25);
  }
  .brand-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    border-radius: 10px;
    background: #0f172a;
  }
  .brand-name {
    font-weight: 700;
    font-size: 1.05rem;
    display: block;
    line-height: 1.1;
  }
  .brand-role {
    font-size: 0.68rem;
    color: var(--accent-cyan);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .nav-links {
    display: none;
    align-items: center;
    gap: 1.65rem;
  }
  @media (min-width: 860px) {
    .nav-links {
      display: flex;
    }
  }
  .nav-links a {
    text-decoration: none;
    color: var(--text-secondary);
    font-size: 0.875rem;
    font-weight: 500;
    transition: color 0.2s ease;
  }
  .nav-links a:hover {
    color: var(--accent-cyan);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 0.55rem;
  }

  /* Buttons */
  .btn {
    border: none;
    cursor: pointer;
    font-family: inherit;
    font-weight: 600;
    border-radius: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    text-decoration: none;
  }
  .btn:active {
    transform: scale(0.97);
  }
  .btn-ghost {
    padding: 0.55rem 0.8rem;
    background: var(--bg-subtle);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    font-size: 0.8rem;
  }
  .btn-ghost:hover {
    border-color: var(--border-strong);
  }
  .btn-primary {
    padding: 0.58rem 1rem;
    background: linear-gradient(135deg, #06b6d4, #6366f1);
    color: #ffffff;
    font-size: 0.82rem;
    box-shadow: 0 6px 18px rgba(6, 182, 212, 0.25);
  }
  .btn-primary:hover {
    filter: brightness(1.08);
    box-shadow: 0 8px 24px rgba(6, 182, 212, 0.36);
  }
  .btn-label-desktop {
    display: none;
  }
  @media (min-width: 640px) {
    .btn-label-desktop {
      display: inline;
    }
  }

  /* Glass Surface Card */
  .glass-card {
    background: var(--bg-surface);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    box-shadow: var(--shadow-card);
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease, background-color 0.35s ease;
  }
  .glass-card-interactive:hover {
    transform: translateY(-4px);
    border-color: var(--border-strong);
  }

  /* Hero Section */
  .hero-section {
    position: relative;
    width: 100%;
    z-index: 10;
    padding: 2.5rem 0 4.5rem;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.5rem;
    align-items: center;
    padding: 0 1.25rem;
  }
  @media (min-width: 1024px) {
    .hero-grid {
      grid-template-columns: 1.05fr 0.95fr;
      gap: 2rem;
    }
  }

  .hero-left {
    order: 2;
    display: flex;
    flex-direction: column;
    gap: 1.35rem;
  }
  .hero-right {
    order: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  @media (min-width: 1024px) {
    .hero-left { order: 1; }
    .hero-right { order: 2; }
  }

  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    align-self: flex-start;
    padding: 0.4rem 0.9rem;
    border-radius: 9999px;
    background: rgba(6, 182, 212, 0.12);
    border: 1px solid rgba(6, 182, 212, 0.3);
    color: var(--accent-cyan);
    font-size: 0.76rem;
  }
  .pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #10b981;
    animation: pulseGlow 1.8s infinite;
  }
  @keyframes pulseGlow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(1.25); }
  }

  .hero-title {
    font-size: clamp(2rem, 4.2vw, 3.25rem);
    font-weight: 800;
    line-height: 1.12;
    letter-spacing: -0.025em;
  }
  .gradient-text {
    background: linear-gradient(90deg, #06b6d4, #6366f1, #10b981);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .hero-bio {
    font-size: 1rem;
    line-height: 1.65;
    color: var(--text-secondary);
    max-width: 580px;
  }
  .hero-bio strong {
    color: var(--accent-cyan);
    font-weight: 600;
  }

  /* Quick Selector Pills */
  .selector-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.55rem;
  }
  .section-kicker {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--text-muted);
  }
  .pill-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }
  .tech-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.38rem 0.72rem;
    border-radius: 11px;
    border: 1px solid var(--border-color);
    background: var(--bg-subtle);
    color: var(--text-secondary);
    font-size: 0.78rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .tech-pill:hover {
    border-color: var(--border-strong);
    color: var(--text-primary);
  }
  .tech-pill.active {
    background: rgba(6, 182, 212, 0.16);
    border-color: var(--accent-cyan-bright);
    color: var(--text-primary);
    box-shadow: 0 4px 14px rgba(6, 182, 212, 0.18);
  }
  .tech-pill-icon {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    background: #ffffff;
    padding: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(15, 23, 42, 0.1);
  }
  .tech-pill-icon img {
    width: 14px;
    height: 14px;
    object-fit: contain;
  }

  /* Active Spotlight Card */
  .spotlight-card {
    padding: 1.4rem;
    border-color: var(--border-strong);
    position: relative;
    overflow: hidden;
  }
  .spotlight-animate {
    animation: spotlightReveal 0.36s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes spotlightReveal {
    from { opacity: 0; transform: translateY(10px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .spotlight-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.85rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
  }
  .spotlight-identity {
    display: flex;
    align-items: center;
    gap: 0.85rem;
  }
  .spotlight-logo-box {
    width: 54px;
    height: 54px;
    border-radius: 16px;
    background: linear-gradient(145deg, #ffffff, #ecfeff);
    padding: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--accent-cyan-bright);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.25);
    flex-shrink: 0;
  }
  .spotlight-logo-box img {
    width: 34px;
    height: 34px;
    object-fit: contain;
  }
  .badge-tag {
    display: inline-block;
    padding: 0.18rem 0.5rem;
    border-radius: 6px;
    font-size: 0.68rem;
    background: rgba(6, 182, 212, 0.14);
    color: var(--accent-cyan);
    border: 1px solid rgba(6, 182, 212, 0.3);
    text-transform: uppercase;
  }
  .spotlight-tech-name {
    font-size: 1.25rem;
    font-weight: 700;
    margin-top: 0.2rem;
  }
  .spotlight-tech-level {
    font-size: 0.82rem;
    font-weight: 400;
    color: var(--text-muted);
  }
  .spotlight-body {
    padding-top: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }
  .spotlight-meta-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .metrics-pill {
    font-size: 0.72rem;
    padding: 0.2rem 0.65rem;
    border-radius: 9999px;
    background: rgba(99, 102, 241, 0.14);
    color: var(--accent-indigo);
    border: 1px solid rgba(99, 102, 241, 0.25);
  }
  .spotlight-project-title {
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.35;
  }
  .spotlight-project-desc {
    font-size: 0.88rem;
    line-height: 1.6;
    color: var(--text-secondary);
  }
  .spotlight-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding-top: 0.35rem;
  }
  .tag-group {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .code-tag {
    font-size: 0.7rem;
    padding: 0.22rem 0.52rem;
    border-radius: 7px;
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    color: var(--text-secondary);
  }

  /* Orbit Stage & Portrait */
  .orbit-hint {
    margin-bottom: 0.5rem;
    padding: 0.42rem 0.9rem;
    border-radius: 9999px;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 0.75rem;
    color: var(--text-secondary);
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  }
  .hero-stage {
    position: relative;
    width: 100%;
    max-width: 520px;
    height: 490px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    user-select: none;
  }
  @media (max-width: 480px) {
    .hero-stage {
      height: 410px;
      max-width: 350px;
    }
  }
  .halo-svg {
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    height: 155px;
    pointer-events: none;
    z-index: 5;
  }
  .portrait-glow {
    position: absolute;
    bottom: 28px;
    width: 290px;
    height: 290px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(6, 182, 212, 0.24), rgba(99, 102, 241, 0.14), transparent 70%);
    filter: blur(22px);
    z-index: 10;
    pointer-events: none;
  }
  .orbit-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .orbit-node {
    position: absolute;
    top: 0;
    left: 0;
    width: 56px;
    height: 56px;
    border-radius: 17px;
    background: linear-gradient(145deg, #ffffff, #e2e8f0);
    border: 2px solid rgba(6, 182, 212, 0.55);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.24), 0 0 14px rgba(34, 211, 238, 0.28);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    pointer-events: auto;
    will-change: transform, opacity;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  }
  @media (max-width: 480px) {
    .orbit-node {
      width: 46px;
      height: 46px;
      border-radius: 14px;
    }
  }
  .orbit-node img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    pointer-events: none;
  }
  @media (max-width: 480px) {
    .orbit-node img {
      width: 26px;
      height: 26px;
    }
  }
  .orbit-node:hover {
    border-color: #06b6d4;
    box-shadow: 0 0 24px rgba(34, 211, 238, 0.85);
  }
  .orbit-node.selected {
    background: linear-gradient(145deg, #ffffff, #cffafe);
    border: 2.5px solid #06b6d4;
    box-shadow: 0 0 28px rgba(34, 211, 238, 0.95), 0 0 46px rgba(99, 102, 241, 0.45);
  }
  .orbit-label {
    position: absolute;
    bottom: -22px;
    left: 50%;
    transform: translateX(-50%);
    background: #0f172a;
    color: #22d3ee;
    font-size: 10px;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 9999px;
    white-space: nowrap;
    border: 1px solid rgba(34, 211, 238, 0.45);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
  }
  .orbit-node:hover .orbit-label,
  .orbit-node.selected .orbit-label {
    opacity: 1;
  }

  .portrait-frame {
    position: relative;
    z-index: 15;
    width: 310px;
    height: 390px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    pointer-events: none;
  }
  @media (max-width: 480px) {
    .portrait-frame {
      width: 240px;
      height: 310px;
    }
  }
  .portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: bottom center;
    filter: var(--portrait-shadow);
    -webkit-mask-image: linear-gradient(to bottom, black 84%, transparent 100%);
    mask-image: linear-gradient(to bottom, black 84%, transparent 100%);
  }

  .stage-footer-pill {
    position: absolute;
    bottom: 8px;
    z-index: 30;
    padding: 0.45rem 0.95rem;
    border-radius: 14px;
    background: var(--bg-surface);
    backdrop-filter: blur(12px);
    border: 1px solid var(--border-color);
    font-size: 0.74rem;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 0.6rem;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
  .dot-cluster {
    display: flex;
    gap: 4px;
  }
  .dot-cluster span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  /* Portfolio Sections */
  .section-block {
    position: relative;
    width: 100%;
    z-index: 10;
    padding: 4.5rem 1.25rem;
    border-top: 1px solid var(--border-color);
  }
  .section-header-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.25rem;
    margin-bottom: 2.25rem;
  }
  .section-eyebrow {
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--accent-cyan);
    display: block;
    margin-bottom: 0.4rem;
  }
  .section-title {
    font-size: clamp(1.65rem, 3vw, 2.35rem);
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  .section-subtitle {
    font-size: 0.94rem;
    color: var(--text-secondary);
    max-width: 640px;
    margin-top: 0.45rem;
    line-height: 1.6;
  }

  /* Projects Grid */
  .projects-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.35rem;
  }
  @media (min-width: 720px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 1050px) {
    .projects-grid { grid-template-columns: repeat(3, 1fr); }
  }

  .project-card {
    padding: 1.45rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .project-card.highlighted {
    border-color: var(--accent-cyan-bright);
    box-shadow: 0 0 0 1px rgba(6, 182, 212, 0.35), var(--shadow-card);
  }
  .project-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }
  .project-tech-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .project-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: #ffffff;
    padding: 7px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(15, 23, 42, 0.1);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  }
  .project-icon-box img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
  .project-title {
    font-size: 1.08rem;
    font-weight: 700;
    line-height: 1.35;
    margin-bottom: 0.55rem;
  }
  .project-desc {
    font-size: 0.86rem;
    line-height: 1.6;
    color: var(--text-secondary);
    margin-bottom: 1.15rem;
  }
  .project-bottom {
    padding-top: 0.95rem;
    border-top: 1px solid var(--border-color);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .project-metrics {
    font-size: 0.74rem;
    color: var(--accent-emerald);
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }
  .project-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.25rem;
  }
  .link-action {
    background: none;
    border: none;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--accent-cyan);
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0;
  }
  .link-action:hover {
    text-decoration: underline;
  }
  .link-muted {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.72rem;
    color: var(--text-muted);
    text-decoration: underline;
  }
  .link-muted:hover {
    color: var(--text-primary);
  }

  /* About Grid */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    align-items: center;
  }
  @media (min-width: 980px) {
    .about-grid { grid-template-columns: 5fr 7fr; }
  }
  .about-summary-card {
    padding: 2rem;
    border-radius: 24px;
  }
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
    padding-top: 1.25rem;
    margin-top: 1.5rem;
    border-top: 1px solid var(--border-color);
    text-align: center;
  }
  .stat-value {
    font-size: 1.55rem;
    font-weight: 800;
    color: var(--accent-cyan);
  }
  .stat-label {
    font-size: 0.74rem;
    color: var(--text-muted);
    margin-top: 0.2rem;
  }
  .pillars-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }
  @media (min-width: 640px) {
    .pillars-grid { grid-template-columns: repeat(2, 1fr); }
  }
  .pillar-card {
    padding: 1.45rem;
  }
  .pillar-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: rgba(6, 182, 212, 0.14);
    border: 1px solid rgba(6, 182, 212, 0.28);
    color: var(--accent-cyan);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.9rem;
  }

  /* Skills Matrix */
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.1rem;
  }
  @media (min-width: 640px) {
    .skills-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 1024px) {
    .skills-grid { grid-template-columns: repeat(3, 1fr); }
  }
  .skill-card {
    padding: 1.2rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    cursor: pointer;
  }
  .skill-logo {
    width: 52px;
    height: 52px;
    border-radius: 15px;
    background: #ffffff;
    padding: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: 1px solid rgba(15, 23, 42, 0.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
  .skill-logo img {
    width: 32px;
    height: 32px;
    object-fit: contain;
  }
  .skill-details {
    flex: 1;
    min-width: 0;
  }
  .skill-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.25rem;
  }
  .skill-tagline {
    font-size: 0.76rem;
    color: var(--text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 0.55rem;
  }
  .progress-track {
    width: 100%;
    height: 6px;
    border-radius: 9999px;
    background: var(--bg-subtle);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    border-radius: 9999px;
    transition: width 0.6s ease;
  }

  /* Timeline */
  .timeline-list {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 1.35rem;
    padding-left: 2rem;
  }
  .timeline-list::before {
    content: '';
    position: absolute;
    left: 7px;
    top: 6px;
    bottom: 6px;
    width: 2px;
    background: linear-gradient(to bottom, #06b6d4, #6366f1, transparent);
  }
  .timeline-item {
    position: relative;
  }
  .timeline-dot {
    position: absolute;
    left: -2rem;
    top: 1.45rem;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #06b6d4;
    border: 3px solid var(--bg-primary);
    box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.25);
  }
  .timeline-card {
    padding: 1.45rem;
  }
  .timeline-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.35rem;
  }

  /* Contact */
  .contact-box {
    padding: 2rem;
    border-radius: 26px;
  }
  @media (min-width: 768px) {
    .contact-box { padding: 2.75rem; }
  }
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
  @media (min-width: 960px) {
    .contact-grid { grid-template-columns: 5fr 7fr; }
  }
  .contact-info-item {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    margin-top: 1.1rem;
  }
  .contact-icon-circle {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    color: var(--accent-cyan);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .social-row {
    display: flex;
    gap: 0.65rem;
    margin-top: 1.5rem;
  }
  .social-btn {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: all 0.2s ease;
  }
  .social-btn:hover {
    background: #06b6d4;
    color: #ffffff;
    border-color: #06b6d4;
  }

  /* Form Controls */
  .form-stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .form-row-2 {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  @media (min-width: 600px) {
    .form-row-2 { grid-template-columns: 1fr 1fr; }
  }
  .form-label {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 0.38rem;
  }
  .form-control {
    width: 100%;
    padding: 0.72rem 0.95rem;
    border-radius: 12px;
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    font-family: inherit;
    font-size: 0.88rem;
    outline: none;
    transition: border-color 0.2s ease;
  }
  .form-control:focus {
    border-color: var(--accent-cyan-bright);
  }
  .toast-success {
    padding: 0.8rem 1rem;
    border-radius: 12px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(16, 185, 129, 0.35);
    color: var(--accent-emerald);
    font-size: 0.84rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  /* Modals & Drawers */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 50;
    background: rgba(2, 6, 23, 0.76);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }
  .modal-panel {
    width: 100%;
    max-width: 640px;
    max-height: 90vh;
    overflow-y: auto;
    background: var(--bg-surface-solid);
    border: 1px solid var(--border-strong);
    border-radius: 24px;
    padding: 1.75rem;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
    animation: spotlightReveal 0.28s ease;
  }
  .highlights-box {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 1rem 1.15rem;
    margin: 1.1rem 0;
  }
  .highlights-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-top: 0.65rem;
    font-size: 0.86rem;
    color: var(--text-secondary);
  }
  .highlights-list li {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    line-height: 1.5;
  }

  /* Footer */
  .site-footer {
    width: 100%;
    border-top: 1px solid var(--border-color);
    padding: 2rem 1.25rem;
    font-size: 0.8rem;
    color: var(--text-muted);
    position: relative;
    z-index: 10;
  }
  .footer-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
`;

function Portfolio() {
  // Theme state (Dark / Light mode)
  const [darkMode, setDarkMode] = useState(true);

  // Selected tech stack for halo & spotlight
  const [selectedTechId, setSelectedTechId] = useState("python");
  const selectedTech =
    TECH_STACK_DATA.find((t) => t.id === selectedTechId) || TECH_STACK_DATA[0];

  // Orbit animation state
  const [isOrbitRunning, setIsOrbitRunning] = useState(true);
  const [isOrbitHovered, setIsOrbitHovered] = useState(false);
  const [orbitAngleOffset, setOrbitAngleOffset] = useState(0);
  const [targetAngleOffset, setTargetAngleOffset] = useState(null);
  const [stageWidth, setStageWidth] = useState(520);

  // Filter & modals
  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [modalTech, setModalTech] = useState(null);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  // Customizable profile state
  const [profile, setProfile] = useState({
    name: "Yasin Shalo",
    role: "Full-Stack & AI Engineer",
    availability: "Available for Full-Stack & AI Engineering Roles",
    bio: "I specialize in designing end-to-end software platforms—from high-concurrency Java & Spring Boot microservices and Python AI pipelines to responsive React & modern JavaScript interfaces packaged cleanly in Docker containers.",
    email: "alex.mercer@devportfolio.io",
    location: "Available Worldwide • Remote & On-Site",
    portraitUrl: "50082823-removebg-preview.png",
  });

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    topic: "Full-Stack Web Application",
    message: "",
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  const stageRef = useRef(null);
  const animRef = useRef(null);
  const lastTimeRef = useRef(null);

  // Measure hero stage width responsively so orbit scales smoothly on mobile & desktop
  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth || 520);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // 2.5D Elliptical Orbit Animation Loop using requestAnimationFrame
  useEffect(() => {
    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      setOrbitAngleOffset((prev) => {
        if (targetAngleOffset !== null) {
          const diff = targetAngleOffset - prev;
          if (Math.abs(diff) < 0.01) {
            setTargetAngleOffset(null);
            return targetAngleOffset;
          }
          return prev + diff * Math.min(1, delta * 7);
        } else if (isOrbitRunning && !isOrbitHovered) {
          return prev + delta * 0.48;
        }
        return prev;
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [isOrbitRunning, isOrbitHovered, targetAngleOffset]);

  // Rotate specific tech stack icon to front center (theta = PI / 2)
  const handleSelectTech = (techId) => {
    setSelectedTechId(techId);
    const index = TECH_STACK_DATA.findIndex((t) => t.id === techId);
    if (index !== -1) {
      const total = TECH_STACK_DATA.length;
      const baseAngle = (index / total) * Math.PI * 2;
      let newOffset = Math.PI / 2 - baseAngle;
      const twoPi = Math.PI * 2;
      while (newOffset - orbitAngleOffset > Math.PI) newOffset -= twoPi;
      while (newOffset - orbitAngleOffset < -Math.PI) newOffset += twoPi;
      setTargetAngleOffset(newOffset);
    }
  };

  const handleFilterProjects = (techName) => {
    setActiveProjectFilter(techName);
    const el = document.getElementById("projects-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const filteredProjects =
    activeProjectFilter === "all"
      ? TECH_STACK_DATA
      : TECH_STACK_DATA.filter(
          (item) =>
            item.name.toLowerCase() === activeProjectFilter.toLowerCase() ||
            item.project.tags.some((t) =>
              t.toLowerCase().includes(activeProjectFilter.toLowerCase()),
            ),
        );

  const isMobileStage = stageWidth < 420;
  const centerX = stageWidth / 2;
  const centerY = isMobileStage ? 72 : 86;
  const radiusX = isMobileStage ? 138 : 208;
  const radiusY = isMobileStage ? 30 : 44;
  const nodeHalf = isMobileStage ? 23 : 28;

  return (
    <div
      className={`portfolio-root ${darkMode ? "theme-dark" : "theme-light"}`}
    >
      <style>{PURE_CSS_STYLES}</style>

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb orb-left" />
      <div className="ambient-orb orb-right" />

      {/* STICKY HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link">
            <div className="brand-avatar">
              <img
                src={profile.portraitUrl}
                alt={profile.name}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
            <div>
              <span className="brand-name">{profile.name}</span>
              <span className="brand-role mono">{profile.role}</span>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#top">Orbit &amp; Spotlight</a>
            <a href="#projects-section">Projects</a>
            <a href="#about">About</a>
            <a href="#skills">Tech Matrix</a>
            <a href="#experience">Milestones</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="btn btn-ghost"
              aria-label="Toggle Dark or Light Mode"
            >
              {darkMode ? (
                <Sun size={16} color="#fbbf24" />
              ) : (
                <Moon size={16} color="#4f46e5" />
              )}
              <span className="btn-label-desktop">
                {darkMode ? "Light Mode" : "Dark Mode"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCustomizeOpen(true)}
              className="btn btn-ghost"
            >
              <Sliders size={15} color="#06b6d4" />
              <span className="btn-label-desktop">Customize</span>
            </button>

            <a href="#contact" className="btn btn-primary">
              Hire Me
            </a>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main id="top">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container hero-grid">
            {/* Left Column: Intro + Active Tech Spotlight */}
            <div className="hero-left">
              <div className="status-pill mono">
                <span className="pulse-dot" />
                <span>{profile.availability}</span>
              </div>

              <div>
                <h1 className="hero-title">
                  Hi, I&apos;m{" "}
                  <span className="gradient-text">{profile.name}</span>
                </h1>
                <p className="hero-bio" style={{ marginTop: "0.75rem" }}>
                  {profile.bio}{" "}
                  <strong>Click any tech icon orbiting above my head</strong> to
                  inspect the production project built with it.
                </p>
              </div>

              {/* Quick Tech Selector Pills */}
              <div>
                <div className="selector-header">
                  <span className="section-kicker mono">
                    Interactive Stack Selector
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOrbitRunning(!isOrbitRunning)}
                    className="btn btn-ghost mono"
                    style={{ padding: "0.32rem 0.65rem", fontSize: "0.74rem" }}
                  >
                    {isOrbitRunning ? <Pause size={13} /> : <Play size={13} />}
                    <span>
                      {isOrbitRunning ? "Pause Orbit" : "Resume Orbit"}
                    </span>
                  </button>
                </div>

                <div className="pill-list">
                  {TECH_STACK_DATA.map((tech) => (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => handleSelectTech(tech.id)}
                      className={`tech-pill ${tech.id === selectedTechId ? "active" : ""}`}
                    >
                      <span className="tech-pill-icon">
                        <img src={tech.icon} alt={tech.name} />
                      </span>
                      <span>{tech.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ACTIVE TECH SPOTLIGHT CARD */}
              <div className="glass-card spotlight-card">
                <div key={selectedTech.id} className="spotlight-animate">
                  <div className="spotlight-top">
                    <div className="spotlight-identity">
                      <div className="spotlight-logo-box">
                        <img src={selectedTech.icon} alt={selectedTech.name} />
                      </div>
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            flexWrap: "wrap",
                          }}
                        >
                          <span className="badge-tag mono">
                            Active Spotlight
                          </span>
                          <span
                            className="mono"
                            style={{
                              fontSize: "0.74rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            {selectedTech.category}
                          </span>
                        </div>
                        <h2 className="spotlight-tech-name">
                          {selectedTech.name}{" "}
                          <span className="spotlight-tech-level">
                            • {selectedTech.level} Proficiency
                          </span>
                        </h2>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleFilterProjects(selectedTech.name)}
                      className="btn btn-ghost"
                    >
                      <span>Filter Grid</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  <div className="spotlight-body">
                    <div className="spotlight-meta-row">
                      <span
                        className="mono"
                        style={{
                          fontSize: "0.74rem",
                          color: "var(--accent-emerald)",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          textTransform: "uppercase",
                        }}
                      >
                        <ShieldCheck size={15} />
                        Featured Project Built with {selectedTech.name}
                      </span>
                      <span className="metrics-pill mono">
                        {selectedTech.project.metrics}
                      </span>
                    </div>

                    <h3 className="spotlight-project-title">
                      {selectedTech.project.title}
                    </h3>
                    <p className="spotlight-project-desc">
                      {selectedTech.project.summary}
                    </p>

                    <div className="spotlight-footer">
                      <div className="tag-group">
                        {selectedTech.project.tags.map((tag, i) => (
                          <span key={i} className="code-tag mono">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setModalTech(selectedTech)}
                        className="btn btn-primary"
                      >
                        <span>Inspect Architecture</span>
                        <Expand size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Portrait with 2.5D Orbiting Halo */}
            <div className="hero-right">
              <div className="orbit-hint">
                <span>👆</span>
                <span>
                  Click any orbiting icon above my head to bring it &amp; its
                  project into view
                </span>
              </div>

              <div
                ref={stageRef}
                className="hero-stage"
                onMouseEnter={() => setIsOrbitHovered(true)}
                onMouseLeave={() => setIsOrbitHovered(false)}
              >
                {/* Holographic Ellipse Halo Guide SVG */}
                <svg
                  className="halo-svg"
                  viewBox="0 0 520 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="haloGradPure"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#06b6d4"
                        stopOpacity="0.15"
                      />
                      <stop
                        offset="50%"
                        stopColor="#06b6d4"
                        stopOpacity="0.7"
                      />
                      <stop
                        offset="100%"
                        stopColor="#6366f1"
                        stopOpacity="0.15"
                      />
                    </linearGradient>
                  </defs>
                  <ellipse
                    cx="260"
                    cy="78"
                    rx="212"
                    ry="44"
                    stroke="url(#haloGradPure)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <ellipse
                    cx="260"
                    cy="78"
                    rx="182"
                    ry="34"
                    stroke="rgba(99, 102, 241, 0.24)"
                    strokeWidth="1"
                  />
                </svg>

                <div className="portrait-glow" />

                {/* Orbiting Tech Stack Nodes */}
                <div className="orbit-layer">
                  {TECH_STACK_DATA.map((tech, index) => {
                    const total = TECH_STACK_DATA.length;
                    const baseAngle = (index / total) * Math.PI * 2;
                    const theta = baseAngle + orbitAngleOffset;

                    const x = centerX + Math.cos(theta) * radiusX - nodeHalf;
                    const y = centerY + Math.sin(theta) * radiusY - nodeHalf;
                    const depth = Math.sin(theta);

                    const isSelected = tech.id === selectedTechId;
                    const scale =
                      (0.78 + ((depth + 1) / 2) * 0.34) *
                      (isSelected ? 1.15 : 1);
                    const opacity = 0.62 + ((depth + 1) / 2) * 0.38;
                    const zIndex = isSelected ? 35 : depth >= 0 ? 25 : 8;

                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => handleSelectTech(tech.id)}
                        aria-label={`Select ${tech.name}`}
                        style={{
                          transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                          opacity: isSelected ? 1 : opacity,
                          zIndex,
                        }}
                        className={`orbit-node ${isSelected ? "selected" : ""}`}
                      >
                        <img src={tech.icon} alt={tech.name} />
                        <span className="orbit-label">{tech.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Developer Portrait */}
                <div className="portrait-frame">
                  <img
                    src={developer}
                    alt={profile.name}
                    onError={(e) => {
                      e.target.src =
                        "https://placehold.co/320x400/1e293b/22d3ee?text=Your+Portrait";
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS GRID SECTION */}
        <section id="projects-section" className="section-block">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow mono">
                  Production Engineering
                </span>
                <h2 className="section-title">
                  Featured Projects by Tech Stack
                </h2>
                <p className="section-subtitle">
                  Every technology in my halo powers real-world applications.
                  Filter by stack or click any project to inspect its system
                  architecture and metrics.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveProjectFilter("all")}
                  className={`btn ${activeProjectFilter === "all" ? "btn-primary" : "btn-ghost"}`}
                >
                  All Projects (9)
                </button>
                {activeProjectFilter !== "all" && (
                  <div
                    className="mono"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      padding: "0.45rem 0.75rem",
                      borderRadius: "11px",
                      background: "rgba(99, 102, 241, 0.14)",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                      color: "var(--accent-indigo)",
                      fontSize: "0.76rem",
                    }}
                  >
                    <span>
                      Filtered: <strong>{activeProjectFilter}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProjectFilter("all")}
                      style={{
                        background: "none",
                        border: "none",
                        color: "inherit",
                        cursor: "pointer",
                        display: "flex",
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((tech) => (
                <article
                  key={tech.id}
                  className={`glass-card glass-card-interactive project-card ${
                    tech.id === selectedTechId ? "highlighted" : ""
                  }`}
                >
                  <div>
                    <div className="project-card-top">
                      <div className="project-tech-info">
                        <div className="project-icon-box">
                          <img src={tech.icon} alt={tech.name} />
                        </div>
                        <div>
                          <span
                            className="mono"
                            style={{
                              fontSize: "0.7rem",
                              color: "var(--accent-cyan)",
                              textTransform: "uppercase",
                              display: "block",
                            }}
                          >
                            {tech.name} Focus
                          </span>
                          <span
                            style={{
                              fontSize: "0.76rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            {tech.category}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectTech(tech.id)}
                        title="Spotlight in Hero Halo"
                        className="btn btn-ghost"
                        style={{ padding: "0.45rem" }}
                      >
                        <MailDotIcon size={15} />
                      </button>
                    </div>

                    <h3 className="project-title">{tech.project.title}</h3>
                    <p className="project-desc">{tech.project.summary}</p>
                  </div>

                  <div className="project-bottom">
                    <div className="project-metrics mono">
                      <Zap size={14} />
                      <span>{tech.project.metrics}</span>
                    </div>

                    <div className="tag-group">
                      {tech.project.tags.map((tag, idx) => (
                        <span key={idx} className="code-tag mono">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        onClick={() => setModalTech(tech)}
                        className="link-action"
                      >
                        <span>View Architecture &amp; Specs</span>
                        <ArrowUpRight size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          handleSelectTech(tech.id);
                          const topEl = document.getElementById("top");
                          if (topEl)
                            topEl.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="link-muted mono"
                      >
                        Orbit Focus ↑
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT & PHILOSOPHY SECTION */}
        <section id="about" className="section-block">
          <div className="container about-grid">
            <div className="glass-card about-summary-card">
              <span
                className="section-eyebrow mono"
                style={{ color: "var(--accent-emerald)" }}
              >
                Engineering Philosophy
              </span>
              <h3
                style={{
                  fontSize: "1.55rem",
                  fontWeight: 800,
                  marginBottom: "0.9rem",
                  lineHeight: 1.25,
                }}
              >
                Bridging Intelligent Models with Resilient Infrastructure
              </h3>
              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                }}
              >
                {profile.bio}
              </p>

              <div className="stats-row">
                <div>
                  <div className="stat-value">9+</div>
                  <div className="stat-label">Core Stacks</div>
                </div>
                <div>
                  <div
                    className="stat-value"
                    style={{ color: "var(--accent-indigo)" }}
                  >
                    18+
                  </div>
                  <div className="stat-label">Shipped Apps</div>
                </div>
                <div>
                  <div
                    className="stat-value"
                    style={{ color: "var(--accent-emerald)" }}
                  >
                    99.9%
                  </div>
                  <div className="stat-label">Uptime Focus</div>
                </div>
              </div>
            </div>

            <div className="pillars-grid">
              <div className="glass-card glass-card-interactive pillar-card">
                <div className="pillar-icon">
                  <Cpu size={20} />
                </div>
                <h4
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: "0.45rem",
                  }}
                >
                  AI &amp; Predictive Analytics
                </h4>
                <p
                  style={{
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                  }}
                >
                  Building anomaly detection, fraud prevention, and automated
                  forecasting engines using Python, scikit-learn, and real-time
                  data pipelines.
                </p>
              </div>

              <div className="glass-card glass-card-interactive pillar-card">
                <div
                  className="pillar-icon"
                  style={{ color: "var(--accent-indigo)" }}
                >
                  <Server size={20} />
                </div>
                <h4
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: "0.45rem",
                  }}
                >
                  Enterprise Backend Systems
                </h4>
                <p
                  style={{
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                  }}
                >
                  Architecting low-latency REST &amp; WebSocket APIs with Java,
                  Spring Boot, and Node.js engineered for fault tolerance and
                  security.
                </p>
              </div>

              <div className="glass-card glass-card-interactive pillar-card">
                <div
                  className="pillar-icon"
                  style={{ color: "var(--accent-emerald)" }}
                >
                  <Layers size={20} />
                </div>
                <h4
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: "0.45rem",
                  }}
                >
                  Interactive Frontend Craft
                </h4>
                <p
                  style={{
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                  }}
                >
                  Delivering fluid, accessible web applications with React,
                  semantic HTML5, modern CSS3 architectures, and clean modular
                  JavaScript.
                </p>
              </div>

              <div className="glass-card glass-card-interactive pillar-card">
                <div className="pillar-icon">
                  <Globe size={20} />
                </div>
                <h4
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: "0.45rem",
                  }}
                >
                  Containerized DevOps
                </h4>
                <p
                  style={{
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                  }}
                >
                  Standardizing multi-service deployments with Docker, automated
                  CI/CD workflows, and reproducible cloud environments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS PROFICIENCY MATRIX */}
        <section id="skills" className="section-block">
          <div className="container">
            <div
              style={{
                textAlign: "center",
                maxWidth: "640px",
                margin: "0 auto 2.5rem",
              }}
            >
              <span className="section-eyebrow mono">Technical Arsenal</span>
              <h2 className="section-title">
                The 9 Core Technologies in My Orbit
              </h2>
              <p
                className="section-subtitle"
                style={{ margin: "0.5rem auto 0" }}
              >
                Click any technology card below to immediately highlight it in
                the hero halo and inspect its featured project.
              </p>
            </div>

            <div className="skills-grid">
              {TECH_STACK_DATA.map((tech) => (
                <div
                  key={tech.id}
                  onClick={() => {
                    handleSelectTech(tech.id);
                    const topEl = document.getElementById("top");
                    if (topEl) topEl.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="glass-card glass-card-interactive skill-card"
                >
                  <div className="skill-logo">
                    <img src={tech.icon} alt={tech.name} />
                  </div>
                  <div className="skill-details">
                    <div className="skill-top-row">
                      <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>
                        {tech.name}
                      </h3>
                      <span
                        className="mono"
                        style={{
                          fontSize: "0.76rem",
                          color: "var(--accent-cyan)",
                          fontWeight: 600,
                        }}
                      >
                        {tech.level}
                      </span>
                    </div>
                    <p className="skill-tagline">{tech.tagline}</p>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: tech.level,
                          backgroundColor: tech.accentColor,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE & MILESTONES */}
        <section id="experience" className="section-block">
          <div
            className="container"
            style={{ maxWidth: "920px", margin: "0 auto" }}
          >
            <div style={{ marginBottom: "2.25rem" }}>
              <span
                className="section-eyebrow mono"
                style={{ color: "var(--accent-indigo)" }}
              >
                Career &amp; Engineering Journey
              </span>
              <h2 className="section-title">Experience &amp; Key Milestones</h2>
            </div>

            <div className="timeline-list">
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="glass-card timeline-card">
                  <div className="timeline-header">
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                      Full-Stack &amp; AI Software Engineer
                    </h3>
                    <span className="badge-tag mono">2024 — Present</span>
                  </div>
                  <p
                    style={{
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      color: "var(--accent-indigo)",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Enterprise Cloud &amp; FinTech Systems
                  </p>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                    }}
                  >
                    Architected AI-driven financial risk scoring services in
                    Python paired with React analytics dashboards and Dockerized
                    Spring Boot microservices.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div
                  className="timeline-dot"
                  style={{ background: "#6366f1" }}
                />
                <div className="glass-card timeline-card">
                  <div className="timeline-header">
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                      Backend &amp; Distributed Systems Developer
                    </h3>
                    <span className="badge-tag mono">2022 — 2024</span>
                  </div>
                  <p
                    style={{
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      color: "var(--accent-indigo)",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Smart Infrastructure &amp; IoT Platforms
                  </p>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                    }}
                  >
                    Engineered real-time telemetry and reservation backends
                    using Java, Spring Boot, and Node.js WebSockets serving
                    thousands of concurrent device events.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div
                  className="timeline-dot"
                  style={{ background: "#10b981" }}
                />
                <div className="glass-card timeline-card">
                  <div className="timeline-header">
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                      Frontend &amp; Web Application Developer
                    </h3>
                    <span className="badge-tag mono">2020 — 2022</span>
                  </div>
                  <p
                    style={{
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      color: "var(--accent-indigo)",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Digital Commerce &amp; Interactive Portals
                  </p>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                    }}
                  >
                    Built responsive, high-conversion web applications using
                    semantic HTML5, modern CSS3, JavaScript (ES6+), and React.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-block">
          <div
            className="container"
            style={{ maxWidth: "1080px", margin: "0 auto" }}
          >
            <div className="glass-card contact-box">
              <div className="contact-grid">
                <div>
                  <span className="section-eyebrow mono">
                    Let&apos;s Build Together
                  </span>
                  <h2 className="section-title" style={{ fontSize: "1.85rem" }}>
                    Start a Conversation
                  </h2>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                      marginTop: "0.6rem",
                    }}
                  >
                    Looking for a software engineer who can take an idea from AI
                    model and backend API to polished frontend and Docker
                    deployment? Reach out directly.
                  </p>

                  <div className="contact-info-item">
                    <div className="contact-icon-circle">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "0.74rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        Email
                      </div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                        {profile.email}
                      </div>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div
                      className="contact-icon-circle"
                      style={{ color: "var(--accent-indigo)" }}
                    >
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "0.74rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        Location
                      </div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                        {profile.location}
                      </div>
                    </div>
                  </div>

                  <div className="social-row">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn"
                      aria-label="GitHub"
                    >
                      <MoveDownRightIcon size={19} />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn"
                      aria-label="LinkedIn"
                    >
                      <MailDot size={19} />
                    </a>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn"
                      aria-label="X / Twitter"
                    >
                      <MoveDiagonalIcon size={19} />
                    </a>
                  </div>
                </div>

                <form
                  className="form-stack"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSuccess(true);
                    setContactForm({
                      name: "",
                      email: "",
                      topic: "Full-Stack Web Application",
                      message: "",
                    });
                    setTimeout(() => setContactSuccess(false), 5000);
                  }}
                >
                  <div className="form-row-2">
                    <div>
                      <label className="form-label">Your Name</label>
                      <input
                        type="text"
                        required
                        className="form-control"
                        placeholder="Jane Doe"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        required
                        className="form-control"
                        placeholder="jane@company.com"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">
                      Tech Stack / Topic of Interest
                    </label>
                    <select
                      className="form-control"
                      value={contactForm.topic}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          topic: e.target.value,
                        })
                      }
                    >
                      <option value="Full-Stack Web Application">
                        Full-Stack Web Application (React + Node / Spring Boot)
                      </option>
                      <option value="AI & Python Data Engineering">
                        AI &amp; Python Data Engineering
                      </option>
                      <option value="Java & Spring Boot Microservices">
                        Java &amp; Spring Boot Microservices
                      </option>
                      <option value="Docker & Cloud Deployment">
                        Docker &amp; Cloud Deployment
                      </option>
                      <option value="General Inquiry">
                        General Collaboration / Hiring
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Project Details</label>
                    <textarea
                      rows="4"
                      required
                      className="form-control"
                      placeholder="Tell me about your project goals, timeline, or role..."
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ padding: "0.78rem 1.5rem" }}
                    >
                      <Send size={15} />
                      <span>Send Message</span>
                    </button>
                  </div>

                  {contactSuccess && (
                    <div className="toast-success">
                      <CheckCircle2 size={17} />
                      <span>
                        Message received! Thank you for reaching out — I will
                        respond shortly.
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} <strong>{profile.name}</strong>. Built
            with React, ES6+ JavaScript &amp; Pure Custom CSS.
          </p>
          <a href="#top" className="link-action mono">
            Back to Orbit ↑
          </a>
        </div>
      </footer>

      {/* PROJECT ARCHITECTURE MODAL */}
      {modalTech && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalTech(null);
          }}
        >
          <div className="modal-panel">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "1rem",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{ display: "flex", gap: "0.9rem", alignItems: "center" }}
              >
                <div
                  className="spotlight-logo-box"
                  style={{ width: "48px", height: "48px" }}
                >
                  <img
                    src={modalTech.icon}
                    alt={modalTech.name}
                    style={{ width: "30px", height: "30px" }}
                  />
                </div>
                <div>
                  <span
                    className="section-eyebrow mono"
                    style={{ marginBottom: "0.15rem" }}
                  >
                    {modalTech.name} • {modalTech.category}
                  </span>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      lineHeight: 1.25,
                    }}
                  >
                    {modalTech.project.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalTech(null)}
                className="btn btn-ghost"
                style={{ padding: "0.45rem" }}
              >
                <X size={17} />
              </button>
            </div>

            <p
              style={{
                fontSize: "0.9rem",
                lineHeight: 1.65,
                color: "var(--text-secondary)",
                marginTop: "1rem",
              }}
            >
              {modalTech.project.summary}
            </p>

            <div className="highlights-box">
              <div
                className="mono"
                style={{
                  fontSize: "0.74rem",
                  textTransform: "uppercase",
                  color: "var(--accent-emerald)",
                }}
              >
                Architecture &amp; Key Deliverables
              </div>
              <ul className="highlights-list">
                {modalTech.project.highlights.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2
                      size={16}
                      color="#06b6d4"
                      style={{ marginTop: "2px", flexShrink: 0 }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tag-group" style={{ marginBottom: "1.25rem" }}>
              {modalTech.project.tags.map((tag, idx) => (
                <span key={idx} className="code-tag mono">
                  {tag}
                </span>
              ))}
            </div>

            <div
              style={{
                paddingTop: "1rem",
                borderTop: "1px solid var(--border-color)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.65rem",
              }}
            >
              <div
                style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    const name = modalTech.name;
                    setModalTech(null);
                    handleFilterProjects(name);
                  }}
                  className="btn btn-primary"
                >
                  <ArrowUpRight size={15} />
                  <span>Filter Grid by {modalTech.name}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `${modalTech.project.title}: ${modalTech.project.summary}`,
                    );
                    setCopiedToast(true);
                    setTimeout(() => setCopiedToast(false), 2200);
                  }}
                  className="btn btn-ghost"
                >
                  <Copy size={14} color="#06b6d4" />
                  <span>Copy Summary</span>
                </button>
              </div>

              {copiedToast && (
                <span
                  className="mono"
                  style={{
                    fontSize: "0.76rem",
                    color: "var(--accent-emerald)",
                  }}
                >
                  Copied to clipboard!
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CUSTOMIZE PROFILE MODAL */}
      {isCustomizeOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCustomizeOpen(false);
          }}
        >
          <div className="modal-panel" style={{ maxWidth: "500px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.15rem",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800 }}>
                  Customize Your Portfolio
                </h3>
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                    marginTop: "0.2rem",
                  }}
                >
                  Update your name, role, portrait photo, bio, and contact
                  details live.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomizeOpen(false)}
                className="btn btn-ghost"
                style={{ padding: "0.45rem" }}
              >
                <X size={17} />
              </button>
            </div>

            <form
              className="form-stack"
              onSubmit={(e) => {
                e.preventDefault();
                setIsCustomizeOpen(false);
              }}
            >
              <div>
                <label className="form-label">Update Portrait Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setProfile({
                        ...profile,
                        portraitUrl: URL.createObjectURL(file),
                      });
                    }
                  }}
                />
              </div>

              <div className="form-row-2">
                <div>
                  <label className="form-label">Your Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="form-label">Professional Role</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profile.role}
                    onChange={(e) =>
                      setProfile({ ...profile, role: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Availability Badge</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.availability}
                  onChange={(e) =>
                    setProfile({ ...profile, availability: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="form-label">About / Bio Summary</label>
                <textarea
                  rows="3"
                  className="form-control"
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                />
              </div>

              <div className="form-row-2">
                <div>
                  <label className="form-label">Contact Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profile.location}
                    onChange={(e) =>
                      setProfile({ ...profile, location: e.target.value })
                    }
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "0.6rem",
                  paddingTop: "0.5rem",
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsCustomizeOpen(false)}
                  className="btn btn-ghost"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Apply Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Portfolio;
