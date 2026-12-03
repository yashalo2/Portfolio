import { useState } from "react";
import {
  MdAdd,
  MdArrowBack,
  MdCheckCircle,
  MdDashboard,
  MdDelete,
  MdDrafts,
  MdFolderSpecial,
  MdMail,
  MdMarkEmailUnread,
  MdPerson,
  MdReply,
  MdWorkHistory,
} from "react-icons/md";

// TODO: Replace demo arrays with data fetched from your database / API
const DEMO_PROJECTS = [
  {
    id: 1,
    title: "SentinelAI Fraud Engine",
    tech: "Python",
    summary: "Real-time anomaly detection API.",
  },
  {
    id: 2,
    title: "NexusCore Ledger",
    tech: "Spring Boot",
    summary: "Double-entry payment service.",
  },
];

const DEMO_MILESTONES = [
  {
    id: 1,
    role: "Full-Stack & AI Engineer",
    period: "2024 — Present",
    detail: "Building web apps, APIs, and ML pipelines.",
  },
];

const DEMO_MESSAGES = [
  {
    id: 1,
    sender: "Alex Rivera",
    email: "alex@example.com",
    subject: "Project Inquiry",
    body: "Hi, I would like to chat about a full-stack web project.",
    date: "Dec 3, 2026",
    read: false,
  },
  {
    id: 2,
    sender: "Samira Ali",
    email: "samira@example.com",
    subject: "Backend Role",
    body: "Are you open to discussing a Spring Boot developer role?",
    date: "Dec 2, 2026",
    read: true,
  },
];

const STUDIO_CSS = `
  html, body, #root {
    width: 100%;
    min-height: 100vh;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }

  .studio-root {
    --bg-primary: #090d16;
    --bg-surface: rgba(16, 23, 38, 0.84);
    --bg-subtle: rgba(255, 255, 255, 0.06);
    --bg-input: rgba(9, 13, 22, 0.78);
    --text-primary: #f1f5f9;
    --text-secondary: #cbd5e1;
    --text-muted: #94a3b8;
    --border-color: rgba(255, 255, 255, 0.11);
    --border-strong: rgba(34, 211, 238, 0.48);
    --accent-cyan: #22d3ee;
    --accent-cyan-bright: #06b6d4;
    --accent-indigo: #818cf8;
    --accent-emerald: #34d399;
    --shadow-card: 0 18px 40px -12px rgba(0, 0, 0, 0.65);

    width: 100%;
    min-height: 100vh;
    max-width: 100%;
    margin: 0;
    padding: 1.5rem 1.75rem 3.5rem;
    background-color: var(--bg-primary);
    background-image:
      radial-gradient(circle at 12% 8%, rgba(6, 182, 212, 0.15), transparent 42%),
      radial-gradient(circle at 88% 18%, rgba(99, 102, 241, 0.15), transparent 42%),
      linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
    background-size: auto, auto, 48px 48px, 48px 48px;
    color: var(--text-primary);
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  @media (max-width: 640px) {
    .studio-root {
      padding: 1rem 0.9rem 2.75rem;
    }
  }

  .studio-root * {
    box-sizing: border-box;
  }

  .studio-mono {
    font-family: 'JetBrains Mono', monospace;
  }

  .studio-container {
    width: 100%;
    max-width: 100%;
    margin: 0;
  }

  .studio-topbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.15rem 1.5rem;
    border-radius: 22px;
    background: var(--bg-surface);
    backdrop-filter: blur(18px);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-card);
    margin-bottom: 1.5rem;
    width: 100%;
  }

  .studio-brand {
    display: flex;
    align-items: center;
    gap: 0.9rem;
  }

  .studio-icon-box {
    width: 46px;
    height: 46px;
    border-radius: 15px;
    background: linear-gradient(135deg, rgba(6, 182, 212, 0.22), rgba(99, 102, 241, 0.25));
    border: 1px solid rgba(34, 211, 238, 0.45);
    color: var(--accent-cyan);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 24px rgba(6, 182, 212, 0.2);
  }

  .studio-title {
    margin: 0;
    font-size: clamp(1.3rem, 2.4vw, 1.7rem);
    font-weight: 800;
    letter-spacing: -0.025em;
  }

  .studio-gradient {
    background: linear-gradient(90deg, #22d3ee, #818cf8, #34d399);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .studio-sub {
    margin: 0.2rem 0 0;
    font-size: 0.76rem;
    color: var(--text-muted);
  }

  .studio-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .studio-btn {
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 0.6rem 1rem;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s ease;
  }

  .studio-btn-ghost {
    background: var(--bg-subtle);
    color: var(--text-primary);
  }

  .studio-btn-ghost:hover,
  .studio-btn-ghost.active {
    border-color: var(--border-strong);
    background: rgba(6, 182, 212, 0.14);
    color: var(--accent-cyan);
  }

  .studio-btn-primary {
    border: none;
    background: linear-gradient(135deg, #06b6d4, #6366f1);
    color: #ffffff;
    box-shadow: 0 8px 22px rgba(6, 182, 212, 0.28);
  }

  .studio-btn-primary:hover {
    filter: brightness(1.08);
  }

  .studio-pill {
    padding: 0.12rem 0.5rem;
    border-radius: 999px;
    font-size: 0.72rem;
    background: rgba(6, 182, 212, 0.2);
    color: var(--accent-cyan);
  }

  .studio-metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1rem;
    margin-bottom: 1.5rem;
    width: 100%;
  }

  .studio-metric {
    padding: 1.15rem 1.35rem;
    border-radius: 18px;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: transform 0.22s ease, border-color 0.22s ease;
  }

  .studio-metric:hover {
    transform: translateY(-3px);
    border-color: var(--border-strong);
  }

  .studio-metric-num {
    font-size: 1.65rem;
    font-weight: 800;
    line-height: 1.1;
    color: var(--accent-cyan);
  }

  .studio-card {
    padding: 1.55rem;
    border-radius: 22px;
    background: var(--bg-surface);
    backdrop-filter: blur(16px);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-card);
    width: 100%;
  }

  .studio-card-head {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding-bottom: 0.85rem;
    margin-bottom: 1.15rem;
    border-bottom: 1px solid var(--border-color);
  }

  .studio-card-head h2 {
    margin: 0;
    font-size: 1.06rem;
    font-weight: 700;
  }

  .studio-bento {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    gap: 1.35rem;
    align-items: start;
    width: 100%;
  }

  .studio-form {
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
  }

  .studio-row-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 0.85rem;
  }

  .studio-label {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 0.35rem;
  }

  .studio-input {
    width: 100%;
    padding: 0.7rem 0.9rem;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    background: var(--bg-input);
    color: var(--text-primary);
    font-family: inherit;
    font-size: 0.88rem;
    outline: none;
  }

  .studio-input:focus {
    border-color: var(--accent-cyan-bright);
  }

  .studio-list {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-top: 1.15rem;
  }

  .studio-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.8rem 0.95rem;
    border-radius: 14px;
    background: var(--bg-subtle);
    border: 1px solid transparent;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .studio-item:hover {
    border-color: var(--border-strong);
    transform: translateX(3px);
  }

  .studio-chip {
    display: inline-block;
    margin-left: 0.45rem;
    padding: 0.14rem 0.5rem;
    border-radius: 999px;
    font-size: 0.7rem;
    background: rgba(6, 182, 212, 0.14);
    color: var(--accent-cyan);
    border: 1px solid rgba(6, 182, 212, 0.28);
  }

  .studio-toast {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1rem;
    border-radius: 12px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(16, 185, 129, 0.35);
    color: var(--accent-emerald);
    font-size: 0.85rem;
    margin-bottom: 1.25rem;
    width: 100%;
  }

  .studio-inbox {
    display: grid;
    grid-template-columns: minmax(310px, 420px) 1fr;
    gap: 1.35rem;
    align-items: start;
    width: 100%;
  }

  @media (max-width: 860px) {
    .studio-inbox {
      grid-template-columns: 1fr;
    }
  }

  .studio-thread {
    padding: 1rem 1.15rem;
    border-radius: 18px;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    cursor: pointer;
    transition: all 0.2s ease;
    width: 100%;
  }

  .studio-thread:hover {
    border-color: var(--border-strong);
    transform: translateY(-2px);
  }

  .studio-thread.active {
    border-color: var(--accent-cyan-bright);
    box-shadow: 0 0 0 1px rgba(6, 182, 212, 0.35), var(--shadow-card);
  }

  .studio-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22d3ee;
    box-shadow: 0 0 10px #22d3ee;
    flex-shrink: 0;
  }

  .studio-quote {
    margin: 1.1rem 0 1.35rem;
    padding: 1.2rem 1.3rem;
    border-radius: 16px;
    background: var(--bg-subtle);
    border-left: 3px solid var(--accent-cyan-bright);
    font-size: 0.94rem;
    line-height: 1.7;
  }
`;

export default function PortfolioStudioAndInbox({ onBackToPortfolio }) {
  const [view, setView] = useState("dashboard"); // "dashboard" | "messages"

  // TODO: Replace initial state with GET requests from your database
  const [projects, setProjects] = useState(DEMO_PROJECTS);
  const [milestones, setMilestones] = useState(DEMO_MILESTONES);
  const [profile, setProfile] = useState({
    name: "Yasin Shalo",
    role: "Full-Stack & AI Engineer",
    bio: "Building scalable full-stack web and AI applications.",
  });

  const [messages, setMessages] = useState(DEMO_MESSAGES);
  const [selectedMsgId, setSelectedMsgId] = useState(
    DEMO_MESSAGES[0]?.id ?? null,
  );

  const [newProject, setNewProject] = useState({
    title: "",
    tech: "",
    summary: "",
  });

  const [newMilestone, setNewMilestone] = useState({
    role: "",
    period: "",
    detail: "",
  });

  const [notice, setNotice] = useState("");

  const unreadCount = messages.filter((m) => !m.read).length;
  const activeMessage = messages.find((m) => m.id === selectedMsgId) || null;

  const showNotice = (text) => {
    setNotice(text);
    setTimeout(() => setNotice(""), 2500);
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    // TODO: Send POST /api/projects to your database
    setProjects([{ id: Date.now(), ...newProject }, ...projects]);
    setNewProject({ title: "", tech: "", summary: "" });
    showNotice("Project added to demo state.");
  };

  const handleDeleteProject = (id) => {
    // TODO: Send DELETE /api/projects/:id to your database
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleAddMilestone = (e) => {
    e.preventDefault();
    if (!newMilestone.role.trim()) return;
    // TODO: Send POST /api/milestones to your database
    setMilestones([{ id: Date.now(), ...newMilestone }, ...milestones]);
    setNewMilestone({ role: "", period: "", detail: "" });
    showNotice("Milestone added to demo state.");
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    // TODO: Send PUT /api/profile to your database
    showNotice("Profile updated in demo state.");
  };

  const markRead = (id, read) => {
    // TODO: Send PATCH /api/messages/:id to your database
    setMessages(messages.map((m) => (m.id === id ? { ...m, read } : m)));
  };

  const deleteMessage = (id) => {
    // TODO: Send DELETE /api/messages/:id to your database
    const remaining = messages.filter((m) => m.id !== id);
    setMessages(remaining);
    if (selectedMsgId === id) {
      setSelectedMsgId(remaining[0]?.id ?? null);
    }
  };

  return (
    <div className="studio-root">
      <style>{STUDIO_CSS}</style>

      <div className="studio-container">
        {/* Top Header */}
        <header className="studio-topbar">
          <div className="studio-brand">
            <div className="studio-icon-box">
              {view === "dashboard" ? (
                <MdDashboard size={24} />
              ) : (
                <MdMarkEmailUnread size={24} />
              )}
            </div>
            <div>
              <h1 className="studio-title">
                {view === "dashboard" ? (
                  <>
                    Portfolio <span className="studio-gradient">Dashboard</span>
                  </>
                ) : (
                  <>
                    Portfolio <span className="studio-gradient">Messages</span>
                  </>
                )}
              </h1>
              <p className="studio-sub studio-mono">
                {view === "dashboard"
                  ? "Add projects, milestones & profile info"
                  : `${messages.length} messages • ${unreadCount} unread`}
              </p>
            </div>
          </div>

          <div className="studio-actions">
            <button
              type="button"
              onClick={() => setView("dashboard")}
              className={`studio-btn studio-btn-ghost ${
                view === "dashboard" ? "active" : ""
              }`}
            >
              <MdDashboard size={18} />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => setView("messages")}
              className={`studio-btn studio-btn-ghost ${
                view === "messages" ? "active" : ""
              }`}
            >
              <MdMail size={18} />
              <span>Messages</span>
              {unreadCount > 0 && (
                <span className="studio-pill studio-mono">{unreadCount}</span>
              )}
            </button>

            {onBackToPortfolio && (
              <button
                type="button"
                onClick={onBackToPortfolio}
                className="studio-btn studio-btn-primary"
              >
                <MdArrowBack size={18} />
                <span>Portfolio</span>
              </button>
            )}
          </div>
        </header>

        {/* Metrics Strip */}
        <div className="studio-metrics">
          <div className="studio-metric">
            <div>
              <div
                className="studio-mono"
                style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}
              >
                PROJECTS
              </div>
              <div className="studio-metric-num">{projects.length}</div>
            </div>
            <MdFolderSpecial size={26} color="#22d3ee" />
          </div>

          <div className="studio-metric">
            <div>
              <div
                className="studio-mono"
                style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}
              >
                MILESTONES
              </div>
              <div className="studio-metric-num" style={{ color: "#818cf8" }}>
                {milestones.length}
              </div>
            </div>
            <MdWorkHistory size={26} color="#818cf8" />
          </div>

          <div className="studio-metric">
            <div>
              <div
                className="studio-mono"
                style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}
              >
                UNREAD MESSAGES
              </div>
              <div className="studio-metric-num" style={{ color: "#34d399" }}>
                {unreadCount}
              </div>
            </div>
            <MdMail size={26} color="#34d399" />
          </div>
        </div>

        {notice && (
          <div className="studio-toast">
            <MdCheckCircle size={18} />
            <span>{notice}</span>
          </div>
        )}

        {/* DASHBOARD VIEW */}
        {view === "dashboard" && (
          <div className="studio-bento">
            <div className="studio-card">
              <div className="studio-card-head">
                <MdFolderSpecial size={21} color="#22d3ee" />
                <h2>Add Portfolio Project</h2>
              </div>

              <form className="studio-form" onSubmit={handleAddProject}>
                <div>
                  <label className="studio-label">Project Title</label>
                  <input
                    type="text"
                    required
                    className="studio-input"
                    placeholder="e.g., Letef Freight Platform"
                    value={newProject.title}
                    onChange={(e) =>
                      setNewProject({ ...newProject, title: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="studio-label">Tech Stack</label>
                  <input
                    type="text"
                    required
                    className="studio-input"
                    placeholder="e.g., React, Spring Boot"
                    value={newProject.tech}
                    onChange={(e) =>
                      setNewProject({ ...newProject, tech: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="studio-label">Summary</label>
                  <textarea
                    rows="3"
                    required
                    className="studio-input"
                    placeholder="Short project description..."
                    value={newProject.summary}
                    onChange={(e) =>
                      setNewProject({ ...newProject, summary: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="studio-btn studio-btn-primary">
                  <MdAdd size={19} />
                  <span>Add Project</span>
                </button>
              </form>

              <div className="studio-list">
                {projects.map((proj) => (
                  <div key={proj.id} className="studio-item">
                    <div>
                      <strong style={{ fontSize: "0.9rem" }}>
                        {proj.title}
                      </strong>
                      <span className="studio-chip studio-mono">
                        {proj.tech}
                      </span>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-secondary)",
                          marginTop: "0.2rem",
                        }}
                      >
                        {proj.summary}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      className="studio-btn studio-btn-ghost"
                      style={{ padding: "0.45rem" }}
                      aria-label="Delete project"
                    >
                      <MdDelete size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.35rem",
              }}
            >
              <div className="studio-card">
                <div className="studio-card-head">
                  <MdPerson size={21} color="#22d3ee" />
                  <h2>Profile Info</h2>
                </div>

                <form className="studio-form" onSubmit={handleSaveProfile}>
                  <div className="studio-row-2">
                    <div>
                      <label className="studio-label">Name</label>
                      <input
                        type="text"
                        className="studio-input"
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({ ...profile, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="studio-label">Role</label>
                      <input
                        type="text"
                        className="studio-input"
                        value={profile.role}
                        onChange={(e) =>
                          setProfile({ ...profile, role: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="studio-label">Bio</label>
                    <textarea
                      rows="2"
                      className="studio-input"
                      value={profile.bio}
                      onChange={(e) =>
                        setProfile({ ...profile, bio: e.target.value })
                      }
                    />
                  </div>

                  <button type="submit" className="studio-btn studio-btn-ghost">
                    <MdCheckCircle size={18} color="#34d399" />
                    <span>Save Profile Info</span>
                  </button>
                </form>
              </div>

              <div className="studio-card">
                <div className="studio-card-head">
                  <MdWorkHistory size={21} color="#818cf8" />
                  <h2>Add Milestone</h2>
                </div>

                <form className="studio-form" onSubmit={handleAddMilestone}>
                  <div className="studio-row-2">
                    <div>
                      <label className="studio-label">Role / Title</label>
                      <input
                        type="text"
                        required
                        className="studio-input"
                        placeholder="Software Engineer"
                        value={newMilestone.role}
                        onChange={(e) =>
                          setNewMilestone({
                            ...newMilestone,
                            role: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="studio-label">Period</label>
                      <input
                        type="text"
                        required
                        className="studio-input"
                        placeholder="2025 — Present"
                        value={newMilestone.period}
                        onChange={(e) =>
                          setNewMilestone({
                            ...newMilestone,
                            period: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="studio-label">Summary</label>
                    <input
                      type="text"
                      required
                      className="studio-input"
                      placeholder="Key highlight..."
                      value={newMilestone.detail}
                      onChange={(e) =>
                        setNewMilestone({
                          ...newMilestone,
                          detail: e.target.value,
                        })
                      }
                    />
                  </div>

                  <button type="submit" className="studio-btn studio-btn-ghost">
                    <MdAdd size={18} />
                    <span>Add Milestone</span>
                  </button>
                </form>

                <div className="studio-list">
                  {milestones.map((m) => (
                    <div key={m.id} className="studio-item">
                      <div>
                        <strong style={{ fontSize: "0.88rem" }}>
                          {m.role}
                        </strong>
                        <span className="studio-chip studio-mono">
                          {m.period}
                        </span>
                        <div
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--text-secondary)",
                            marginTop: "0.2rem",
                          }}
                        >
                          {m.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MESSAGES VIEW */}
        {view === "messages" && (
          <div className="studio-inbox">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => {
                    setSelectedMsgId(msg.id);
                    if (!msg.read) markRead(msg.id, true);
                  }}
                  className={`studio-thread ${
                    selectedMsgId === msg.id ? "active" : ""
                  }`}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                      }}
                    >
                      {!msg.read && <span className="studio-dot" />}
                      <span
                        style={{
                          fontWeight: msg.read ? 500 : 800,
                          fontSize: "0.92rem",
                        }}
                      >
                        {msg.sender}
                      </span>
                    </div>
                    <span
                      className="studio-mono"
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {msg.date}
                    </span>
                  </div>

                  <div
                    className="studio-mono"
                    style={{
                      fontSize: "0.76rem",
                      color: "var(--accent-cyan)",
                      marginBottom: "0.3rem",
                    }}
                  >
                    {msg.subject}
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.82rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {msg.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="studio-card">
              {activeMessage ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "0.75rem",
                      paddingBottom: "0.95rem",
                      borderBottom: "1px solid var(--border-color)",
                    }}
                  >
                    <div>
                      <span
                        className="studio-chip studio-mono"
                        style={{ marginLeft: 0 }}
                      >
                        {activeMessage.date}
                      </span>
                      <h2
                        style={{
                          margin: "0.45rem 0 0.2rem",
                          fontSize: "1.2rem",
                          fontWeight: 800,
                        }}
                      >
                        {activeMessage.subject}
                      </h2>
                      <div
                        className="studio-mono"
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {activeMessage.sender} &lt;{activeMessage.email}&gt;
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "0.45rem" }}>
                      <button
                        type="button"
                        onClick={() =>
                          markRead(activeMessage.id, !activeMessage.read)
                        }
                        className="studio-btn studio-btn-ghost"
                        style={{ padding: "0.48rem" }}
                        title={activeMessage.read ? "Mark unread" : "Mark read"}
                      >
                        {activeMessage.read ? (
                          <MdMarkEmailUnread size={18} color="#22d3ee" />
                        ) : (
                          <MdDrafts size={18} color="#818cf8" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteMessage(activeMessage.id)}
                        className="studio-btn studio-btn-ghost"
                        style={{ padding: "0.48rem" }}
                        title="Delete message"
                      >
                        <MdDelete size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="studio-quote">{activeMessage.body}</div>

                  <a
                    href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(
                      activeMessage.subject,
                    )}`}
                    className="studio-btn studio-btn-primary"
                  >
                    <MdReply size={18} />
                    <span>Reply</span>
                  </a>
                </>
              ) : (
                <p style={{ color: "var(--text-muted)" }}>
                  No message selected.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
