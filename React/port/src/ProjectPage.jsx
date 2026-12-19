import { ArrowUpRight, MailDotIcon, Zap } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactIcon from "./assets/atom.png";
import css from "./assets/css-3.png";
import docker from "./assets/docker.png";
import html from "./assets/html-5-logo.png";
import script from "./assets/java.png";
import node from "./assets/node.png";
import program from "./assets/program.png";
import python from "./assets/python.png";
import springBoot from "./assets/springBoot.png";
import "./portfolio.css";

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
    icon: springBoot,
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

function Projects() {
  const navigate = useNavigate();
  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [selectedTechId, setSelectedTechId] = useState("python");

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
  return (
    <div className="portfolio-root">
      <div className="ambient-orb orb-left" />
      <div className="ambient-orb orb-right" />
      <section id="projects-section" className="section-block">
        <button
          style={{
            padding: "0.5em",
            position: "absolute",
            top: "1rem",
            left: "1rem",
            background:
              "linear-gradient(90deg, rgba(97, 99, 212, 0.32), hsla(239, 79%, 58%, 0.64))",
            border: "1px solid var(--accent-indigo)",
            borderRadius: "8px",
            color: "#000",
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          Back to Portfolio
        </button>

        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow mono">
                Production Engineering
              </span>
              <h2 className="section-title">Featured Projects by Tech Stack</h2>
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
                        if (topEl) topEl.scrollIntoView({ behavior: "smooth" });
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
    </div>
  );
}
export default Projects;
