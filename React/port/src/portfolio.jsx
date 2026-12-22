import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Expand,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MailDot,
  MapPin,
  MoveDiagonalIcon,
  MoveDownRightIcon,
  Pause,
  Play,
  Send,
  Server,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ReactIcon from "./assets/atom.png";
import css from "./assets/css-3.png";
import developer from "./assets/developer.png";
import docker from "./assets/docker.png";
import html from "./assets/html-5-logo.png";
import script from "./assets/java.png";
import logo from "./assets/logo.png";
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
const groupProjectsById = (rows) => {
  const map = new Map();

  for (const row of rows) {
    const id = row.id;
    let project = map.get(id);

    if (!project) {
      project = {
        id: row.id,
        title: row.title,
        summery: row.summery,
        techName: row.techName,
        icon: row.icon,
        image: row.metrics,
        category: row.category ?? row.catagory ?? "",
        metrics: row.metrics ?? "",
        tags: [],
      };
      map.set(id, project);
    }

    if (row.tag && !project.tags.includes(row.tag)) {
      project.tags.push(row.tag);
    }
  }

  return Array.from(map.values());
};
function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate();
  const [techStack, setTechStack] = useState([]);
  const [projects, setProjects] = useState([]);

  const [selectedTechId, setSelectedTechId] = useState("python");
  const selectedTech =
    techStack.find((t) => t.id === selectedTechId) || techStack[0];
  const [isOrbitRunning, setIsOrbitRunning] = useState(true);
  const [isOrbitHovered, setIsOrbitHovered] = useState(false);
  const [orbitAngleOffset, setOrbitAngleOffset] = useState(0);
  const [targetAngleOffset, setTargetAngleOffset] = useState(null);
  const [stageWidth, setStageWidth] = useState(520);
  const [milestones, setMilestones] = useState([]);

  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [modalTech, setModalTech] = useState(null);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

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
  const GetProject = async () => {
    try {
      const response = await fetch(`${Base_URL}/getProjectWithImage.php`);
      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };
  const GetTechStack = async () => {
    try {
      const response = await fetch(`${Base_URL}/getTechStack.php`);
      const data = await response.json();
      setTechStack(data);
    } catch (err) {
      console.log(err);
    }
  };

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

  const handleSelectTech = (techId) => {
    setSelectedTechId(techId);
    const index = techStack.findIndex((t) => t.id === techId);
    if (index !== -1) {
      const total = techStack.length;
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
  const GetPostedProjects = async () => {
    try {
      const response = await fetch(`${Base_URL}/GetPostedProject.php`);
      const data = await response.json();
      const grouped = groupProjectsById(Array.isArray(data) ? data : []);
      setProjects(grouped);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getMileStone();
    GetTechStack();
    GetPostedProjects();
  }, [selectedTechId]);
  return (
    <div className={`portfolio-root theme-dark`}>
      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb orb-left" />
      <div className="ambient-orb orb-right" />

      {/* STICKY HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link">
            <div className="brand-avatar">
              <img
                src={logo}
                alt={profile.name}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
                style={{ background: "#ffffff" }}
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
                  {techStack.map((tech) => (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => handleSelectTech(tech.id)}
                      className={`tech-pill ${tech.id === selectedTechId ? "active" : ""}`}
                    >
                      <span className="tech-pill-icon">
                        <img
                          src={`${Base_URL}/${tech.icon}`}
                          alt={tech.techName}
                        />
                      </span>
                      <span>{tech.techName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ACTIVE TECH SPOTLIGHT CARD */}
              <div className="glass-card spotlight-card">
                {techStack.length > 0 && (
                  <div key={selectedTech.id} className="spotlight-animate">
                    <div className="spotlight-top">
                      <div className="spotlight-identity">
                        <div className="spotlight-logo-box">
                          <img
                            src={`${Base_URL}/${selectedTech.icon}`}
                            alt={selectedTech.techName}
                          />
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
                            {selectedTech.techName}{" "}
                            <span className="spotlight-tech-level">
                              • {selectedTech.techLevel} Proficiency
                            </span>
                          </h2>
                        </div>
                      </div>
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
                          Description About My {selectedTech.techName} Skill
                        </span>
                      </div>

                      <h3 className="spotlight-project-title">
                        {selectedTech.techName}
                      </h3>
                      <p className="spotlight-project-desc">
                        {selectedTech.descriptions}
                      </p>

                      <div className="spotlight-footer">
                        <button
                          type="button"
                          onClick={() => setModalTech(selectedTech)}
                          className="btn btn-primary"
                        >
                          <span>View Projects</span>
                          <Expand size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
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

                <div className="orbit-layer">
                  {techStack.map((tech, index) => {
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
                        <img src={`${Base_URL}/${tech.icon}`} alt={tech.name} />
                        <span className="orbit-label">{tech.techName}</span>
                      </button>
                    );
                  })}
                </div>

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

        <section id="projects-section" className="section-block">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow mono">
                  Production Engineering
                </span>
                <h2 className="section-title">Some Of Project I Worked On</h2>
                <p className="section-subtitle">
                  You Can view more of my project by clicking the{" "}
                  <a href="#all">View All Project</a>.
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
                  onClick={() => navigate("/projects")}
                  className={`btn ${activeProjectFilter === "all" ? "btn-primary" : "btn-ghost"}`}
                  id="all"
                >
                  View All Projects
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

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "clamp(1.75rem, 5vw, 3.75rem)",
                paddingInline: "clamp(0.75rem, 2.5vw, 1.5rem)",
              }}
            >
              {projects.map((project, idx) => {
                const isReversed = idx % 2 === 1;
                const accents = ["#38bdf8", "#10b981", "#818cf8"];
                const glows = [
                  "rgba(56, 189, 248, 0.22)",
                  "rgba(16, 185, 129, 0.2)",
                  "rgba(129, 140, 248, 0.24)",
                ];
                const accent = accents[idx % accents.length];
                const glow = glows[idx % glows.length];
                const num = String(idx + 1).padStart(2, "0");

                const rawPreview = project.image || project.metrics || "";
                const imageSrc = rawPreview
                  ? `${Base_URL}/${String(rawPreview).replace(/^\/+/, "")}`
                  : null;

                const iconSrc = project.icon
                  ? `${Base_URL}/${String(project.icon).replace(/^\/+/, "")}`
                  : null;

                const tags = Array.isArray(project.tags) ? project.tags : [];

                return (
                  <article
                    key={project.id}
                    data-project-id={project.id}
                    style={{
                      position: "relative",
                      display: "flex",
                      flexWrap: "wrap",
                      flexDirection: isReversed ? "row-reverse" : "row",
                      gap: "clamp(1.25rem, 3.5vw, 2.75rem)",
                      alignItems: "center",
                      padding: "clamp(1.15rem, 3vw, 2.5rem)",
                      borderRadius: "clamp(16px, 2.5vw, 24px)",
                      overflow: "hidden",
                      background:
                        "linear-gradient(145deg, rgba(15, 23, 42, 0.82), rgba(30, 41, 59, 0.48))",
                      border: "1px solid rgba(148, 163, 184, 0.16)",
                      backdropFilter: "blur(18px)",
                      WebkitBackdropFilter: "blur(18px)",
                      boxShadow:
                        "0 24px 55px -24px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        width: "clamp(180px, 30vw, 280px)",
                        height: "clamp(180px, 30vw, 280px)",
                        top: "-110px",
                        right: isReversed ? "auto" : "-90px",
                        left: isReversed ? "-90px" : "auto",
                        borderRadius: "50%",
                        background: glow,
                        filter: "blur(75px)",
                        pointerEvents: "none",
                        zIndex: 0,
                      }}
                    />

                    {/* Text Section */}
                    <div
                      style={{
                        position: "relative",
                        zIndex: 1,
                        flex: "1 1 320px",
                        minWidth: 0,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.55rem",
                          background: "rgba(15, 23, 42, 0.65)",
                          border: `1px solid ${accent}66`,
                          padding: "0.32rem 0.75rem",
                          borderRadius: "999px",
                          marginBottom: "1rem",
                          maxWidth: "100%",
                        }}
                      >
                        {iconSrc && (
                          <img
                            src={iconSrc}
                            alt={project.techName || project.title}
                            style={{
                              width: "16px",
                              height: "16px",
                              objectFit: "contain",
                              display: "block",
                              flexShrink: 0,
                            }}
                          />
                        )}
                        <span
                          className="mono"
                          style={{
                            fontSize: "clamp(0.65rem, 1.5vw, 0.72rem)",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: accent,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {num} • {project.techName || "Stack"}
                          {project.category ? ` • ${project.category}` : ""}
                        </span>
                      </div>

                      <h3
                        style={{
                          margin: "0 0 0.75rem",
                          fontSize: "clamp(1.25rem, 2.5vw, 1.85rem)",
                          fontWeight: 700,
                          lineHeight: 1.2,
                          color: "#f8fafc",
                          wordBreak: "break-word",
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          margin: "0 0 1.25rem",
                          fontSize: "clamp(0.88rem, 1.8vw, 0.94rem)",
                          lineHeight: 1.6,
                          color: "#cbd5e1",
                        }}
                      >
                        {project.summery}
                      </p>

                      {tags.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.45rem",
                            marginBottom: "1.5rem",
                          }}
                        >
                          {tags.map((tag, tagIdx) => (
                            <span
                              key={`${project.id}-${tag}-${tagIdx}`}
                              className="mono"
                              style={{
                                fontSize: "0.72rem",
                                padding: "0.3rem 0.65rem",
                                borderRadius: "8px",
                                color: "#e2e8f0",
                                background: "rgba(15, 23, 42, 0.55)",
                                border: "1px solid rgba(148, 163, 184, 0.22)",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.7rem",
                        }}
                      >
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.45rem",
                              padding: "0.62rem 1.1rem",
                              borderRadius: "10px",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              textDecoration: "none",
                              background: accent,
                              color: "#020617",
                            }}
                          >
                            Live Demo
                            <ExternalLink size={15} />
                          </a>
                        ) : (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.45rem",
                              padding: "0.62rem 1.1rem",
                              borderRadius: "10px",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              background: accent,
                              color: "#020617",
                            }}
                          >
                            {project.techName || "View Build"}
                            <Layers size={15} />
                          </span>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.45rem",
                              padding: "0.62rem 1.1rem",
                              borderRadius: "10px",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              textDecoration: "none",
                              background: "rgba(255, 255, 255, 0.05)",
                              color: "#e2e8f0",
                              border: "1px solid rgba(148, 163, 184, 0.25)",
                            }}
                          >
                            Source Code
                            <Code2 size={15} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Browser Preview Section */}
                    <div
                      style={{
                        position: "relative",
                        zIndex: 1,
                        flex: "1.05 1 320px",
                        minWidth: 0,
                        width: "100%",
                      }}
                    >
                      <div
                        style={{
                          borderRadius: "clamp(12px, 2vw, 16px)",
                          overflow: "hidden",
                          border: "1px solid rgba(148, 163, 184, 0.2)",
                          background: "#020617",
                          boxShadow: "0 18px 42px -18px rgba(0, 0, 0, 0.8)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            padding: "0.55rem 0.8rem",
                            background: "rgba(15, 23, 42, 0.92)",
                            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
                          }}
                        >
                          <span
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: "#f87171",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: "#fbbf24",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: "#4ade80",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            className="mono"
                            style={{
                              marginLeft: "0.45rem",
                              fontSize: "0.68rem",
                              color: "#64748b",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            project/#{project.id}
                          </span>
                        </div>

                        <div
                          style={{
                            aspectRatio: "16 / 10",
                            background: "#020617",
                          }}
                        >
                          {imageSrc ? (
                            <img
                              src={imageSrc}
                              alt={`${project.title} preview`}
                              loading="lazy"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          ) : (
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.5rem",
                                color: "#64748b",
                                fontSize: "0.82rem",
                              }}
                            >
                              <Zap size={28} />
                              <span>Preview coming soon</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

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
              {techStack.map((tech) => (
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
                    <img src={`${Base_URL}/${tech.icon}`} alt={tech.techName} />
                  </div>
                  <div className="skill-details">
                    <div className="skill-top-row">
                      <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>
                        {tech.techName}
                      </h3>
                      <span
                        className="mono"
                        style={{
                          fontSize: "0.76rem",
                          color: "var(--accent-cyan)",
                          fontWeight: 600,
                        }}
                      >
                        {tech.techLevel}
                      </span>
                    </div>
                    <p className="skill-tagline">{tech.descriptions}</p>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${tech.techLevel}%`,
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
    </div>
  );
}

export default Portfolio;
