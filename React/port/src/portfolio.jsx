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
import { toast } from "react-hot-toast";
import ReactIcon from "./assets/atom.png";
import css from "./assets/css-3.png";
import developer from "./assets/developer.png";
import docker from "./assets/docker.png";
import html from "./assets/html-5-logo.png";
import script from "./assets/java.png";
import node from "./assets/node.png";
import program from "./assets/program.png";
import python from "./assets/python.png";
import springBoot from "./assets/springBoot.png";

import "./portfolio.css";
import { Base_URL } from "./url.js";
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
  const [milestones, setMilestones] = useState([]);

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
    email: "yasin2ashalo@gmail.com",
    location: "Available Worldwide • Remote & On-Site",
    portraitUrl: "50082823-removebg-preview.png",
  });
  const getMileStone = async () => {
    try {
      const response = await fetch(`${Base_URL}/getMileStone.php`);
      const data = await response.json();
      setMilestones(data);
    } catch (err) {
      console.log(err);
    }
  };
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
  const messageRef = useRef(null);
  const AddMessage = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(messageRef.current);
      const response = await fetch(`${Base_URL}/AddMessage.php`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setContactSuccess(true);
      } else {
        toast.error("Failed to submit message. Please try again.");
      }
    } catch (err) {
      console.log(err);
    }
  };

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
  useEffect(() => {
    getMileStone();
  }, []);
  return (
    <div
      className={`portfolio-root ${darkMode ? "theme-dark" : "theme-light"}`}
    >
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
              {milestones.length > 0 ? (
                <>
                  {milestones.map((milestone, index) => (
                    <div className="timeline-item" key={index}>
                      <div className="timeline-dot" />
                      <div className="glass-card timeline-card">
                        <div className="timeline-header">
                          <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                            {milestone.title}
                          </h3>
                          <span className="badge-tag mono">
                            {milestone.period}
                          </span>
                        </div>

                        <p
                          style={{
                            fontSize: "0.88rem",
                            lineHeight: 1.6,
                            color: "var(--text-secondary)",
                          }}
                        >
                          {milestone.summery}
                        </p>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="timeline-item"></div>
              )}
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
                  onSubmit={AddMessage}
                  ref={messageRef}
                >
                  <div className="form-row-2">
                    <div>
                      <label className="form-label">Your Name</label>
                      <input
                        type="text"
                        required
                        className="form-control"
                        placeholder="Jane Doe"
                        name="name"
                      />
                    </div>
                    <div>
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        required
                        className="form-control"
                        placeholder="jane@company.com"
                        name="email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Message</label>
                    <textarea
                      rows="4"
                      required
                      className="form-control"
                      placeholder="Tell me about your project goals, timeline, or role..."
                      name="detail"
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
