import { useEffect, useRef, useState } from "react";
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
  MdStackedBarChart,
  MdWorkHistory,
} from "react-icons/md";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import { Base_URL } from "./url.js";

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

export default function PortfolioStudioAndInbox({ onBackToPortfolio }) {
  const [view, setView] = useState("dashboard");
  const profileRef = useRef(null);
  const mileStoneRef = useRef(null);
  const projectRef = useRef(null);
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [profile, setProfile] = useState({
    Fname: "",
    Prole: "",
    Info: "",
    email: "",
  });
  const [numberOfTags, setNumberOfTags] = useState(0);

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
  const [techStack, SetTechStack] = useState([]);

  const [notice, setNotice] = useState("");
  const techStackRef = useRef(null);
  const GetMessage = async () => {
    try {
      const response = await fetch(`${Base_URL}/GetMessage.php`);
      const data = await response.json();
      console.log(data);
      setMessages(data);
    } catch (err) {
      console.log(err);
    }
  };
  const unreadCount = messages.filter((m) => !m.read).length;
  const activeMessage = messages.find((m) => m.id === selectedMsgId) || null;
  const UpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(profileRef.current);
      const response = await fetch(`${Base_URL}/AddTech.php`, {
        method: "Post",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
      showNotice("Profile updated in demo state.");
    } catch (err) {
      console.log(err);
    } finally {
      console.log("Request completed");
    }
  };
  const GetProfileInfo = async () => {
    try {
      const response = await fetch(`${Base_URL}/GetProfileInfo.php`);
      const data = await response.json();
      setProfile(data);
    } catch (err) {
      console.log(err);
    }
  };
  const AddMileStone = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(mileStoneRef.current);
      const response = await fetch(`${Base_URL}/AddMileStone.php`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    } finally {
      getMileStone();
    }
  };
  const getMileStone = async () => {
    try {
      const response = await fetch(`${Base_URL}/getMileStone.php`);
      const data = await response.json();
      setMilestones(data);
    } catch (err) {
      console.log(err);
    } finally {
      console.log(milestones);
    }
  };
  const AddTechStack = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(techStackRef.current);
      const response = await fetch(`${Base_URL}/AddTechStack.php`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };
  const GetTechStack = async () => {
    try {
      const response = await fetch(`${Base_URL}/GetTechStack.php`);
      const data = await response.json();
      SetTechStack(data);
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };
  const AddProject = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData(projectRef.current);
      const response = await fetch(`${Base_URL}/AddProject.php`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };
  const GetProject = async () => {
    try {
      const response = await fetch(`${Base_URL}/GetProject.php`);
      const data = await response.json();
      setProjects(data);
    } catch (err) {
      console.log(err);
    }
  };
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
    try {
      showNotice("Profile updated in demo state.");
    } catch (er) {
      console.log("Error Occurred!");
    }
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
  useEffect(() => {
    GetProfileInfo();
    getMileStone();
    GetTechStack();
    GetProject();
    GetMessage();
  }, []);
  return (
    <div className="studio-root">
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
              onClick={() => navigate("/")}
              className="studio-btn studio-btn-ghost "
            >
              <MdPerson size={18} />
            </button>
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

        {view === "dashboard" && (
          <div className="studio-bento">
            <div className="studio-card">
              <div className="studio-card-head">
                <MdFolderSpecial size={21} color="#22d3ee" />
                <h2>Add Portfolio Project</h2>
              </div>

              <form
                className="studio-form"
                onSubmit={AddProject}
                ref={projectRef}
              >
                <div>
                  <label className="studio-label">Project Title</label>
                  <input
                    type="text"
                    required
                    className="studio-input"
                    placeholder="e.g., Letef Freight Platform"
                    name="title"
                  />
                </div>

                <div>
                  <label className="studio-label">Tech Stack</label>
                  <select name="tech" className="studio-input">
                    <option value="">Select TechStack</option>
                    {techStack.length > 0 ? (
                      <>
                        {techStack.map((m, index) => (
                          <option key={index} value={m.id}>
                            {m.techName}
                          </option>
                        ))}
                      </>
                    ) : (
                      <option value="">No Tech Stack Found!</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="studio-label">Summary</label>
                  <textarea
                    rows="3"
                    required
                    className="studio-input"
                    placeholder="Short project description..."
                    name="summery"
                  />
                </div>
                <div>
                  <label className="studio-label">Project Image</label>
                  <input
                    type="file"
                    required
                    className="studio-input"
                    name="image"
                  />
                </div>
                <div>
                  <label className="studio-label">Number of Tags</label>
                  <input
                    type="number"
                    required
                    className="studio-input"
                    name="numberOfTags"
                    onChange={(e) => setNumberOfTags(e.target.value)}
                  />
                </div>
                {Array.from({ length: numberOfTags }, (_, index) => (
                  <div key={index}>
                    <label className="studio-label">Tag {index + 1}</label>
                    <input
                      type="text"
                      required
                      className="studio-input"
                      placeholder={`Tag ${index + 1}`}
                      name={`tag${index + 1}`}
                    />
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "0.5rem",
                    textAlign: "center",
                    justifyContent: "space-around",
                  }}
                >
                  <div>
                    <label className="studio-label">Post Project</label>
                    <input
                      type="radio"
                      required
                      className="studio-input"
                      name="postProject"
                      value="yes"
                    />
                  </div>
                  <div>
                    <label className="studio-label">Don't Post Project</label>
                    <input
                      type="radio"
                      required
                      className="studio-input"
                      name="postProject"
                      value="no"
                      defaultChecked
                    />
                  </div>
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
                        {proj.techName}
                      </span>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-secondary)",
                          marginTop: "0.2rem",
                        }}
                      >
                        {proj.summery}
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

                <form
                  className="studio-form"
                  onSubmit={UpdateProfile}
                  ref={profileRef}
                >
                  <div className="studio-row-2">
                    <div>
                      <label className="studio-label">Name</label>
                      <input
                        type="text"
                        className="studio-input"
                        value={profile.Fname}
                        onChange={(e) =>
                          setProfile({ ...profile, Fname: e.target.value })
                        }
                        name="Name"
                      />
                    </div>
                    <div>
                      <label className="studio-label">Role</label>
                      <input
                        type="text"
                        className="studio-input"
                        value={profile.Prole}
                        onChange={(e) =>
                          setProfile({ ...profile, Prole: e.target.value })
                        }
                        name="Role"
                      />
                    </div>
                    <div>
                      <label className="studio-label">Email</label>
                      <input
                        type="text"
                        className="studio-input"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({ ...profile, email: e.target.value })
                        }
                        name="Email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="studio-label">Bio</label>
                    <textarea
                      rows="2"
                      className="studio-input"
                      value={profile.Info}
                      onChange={(e) =>
                        setProfile({ ...profile, Info: e.target.value })
                      }
                      name="Bio"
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
                  <MdStackedBarChart size={21} color="#818cf8" />
                  <h2>Add TechStack</h2>
                </div>

                <form
                  className="studio-form"
                  onSubmit={AddTechStack}
                  ref={techStackRef}
                >
                  <div className="studio-row-2">
                    <div>
                      <label className="studio-label">Tech Name</label>
                      <input
                        type="text"
                        required
                        className="studio-input"
                        name="techName"
                      />
                    </div>
                    <div>
                      <label className="studio-label">category</label>
                      <input
                        type="text"
                        required
                        className="studio-input"
                        name="category"
                      />
                    </div>
                    <div>
                      <label className="studio-label">Tech Level</label>
                      <input
                        type="number"
                        required
                        className="studio-input"
                        name="techLevel"
                      />
                    </div>
                    <div>
                      <label className="studio-label">Icon</label>
                      <input
                        type="file"
                        required
                        className="studio-input"
                        name="icon"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="studio-label">Description</label>
                    <input
                      type="textarea"
                      required
                      className="studio-input"
                      placeholder="Key highlight..."
                      name="descriptions"
                    />
                  </div>

                  <button type="submit" className="studio-btn studio-btn-ghost">
                    <MdAdd size={18} />
                    <span>Add TechStack</span>
                  </button>
                </form>

                <div className="studio-list">
                  {techStack.length > 0 ? (
                    <>
                      {techStack.map((m) => (
                        <div key={m.id} className="studio-item">
                          <div>
                            <img
                              src={`${Base_URL}/${m.icon}`}
                              style={{
                                width: "40px",
                                height: "40px",
                                backgroundColor: "#f1f5f9",
                                borderRadius: "10px",
                                padding: "0.3rem",
                                margin: "0px",
                              }}
                            />

                            <strong
                              style={{
                                fontSize: "0.88rem",
                                marginBottom: "0.5em",
                                padding: "0.5em",
                              }}
                            >
                              {m.techName}
                            </strong>
                            <span className="studio-chip studio-mono">
                              {m.catagory}
                            </span>
                            <span className="studio-chip studio-mono">
                              {m.techLevel} %
                            </span>
                            <div
                              style={{
                                fontSize: "0.8rem",
                                color: "var(--text-secondary)",
                                marginTop: "0.2rem",
                              }}
                            >
                              {m.descriptions}
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div>No Tech Stack Found!</div>
                  )}
                </div>
              </div>
              <div className="studio-card">
                <div className="studio-card-head">
                  <MdWorkHistory size={21} color="#818cf8" />
                  <h2>Add Milestone</h2>
                </div>

                <form
                  className="studio-form"
                  onSubmit={AddMileStone}
                  ref={mileStoneRef}
                >
                  <div className="studio-row-2">
                    <div>
                      <label className="studio-label">Role / Title</label>
                      <input
                        type="text"
                        required
                        className="studio-input"
                        placeholder="Software Engineer"
                        name="title"
                      />
                    </div>
                    <div>
                      <label className="studio-label">Period</label>
                      <input
                        type="text"
                        required
                        className="studio-input"
                        placeholder="2025 — Present"
                        name="period"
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
                      name="summary"
                    />
                  </div>

                  <button type="submit" className="studio-btn studio-btn-ghost">
                    <MdAdd size={18} />
                    <span>Add Milestone</span>
                  </button>
                </form>

                <div className="studio-list">
                  {milestones.length > 0 ? (
                    <>
                      {milestones.map((m) => (
                        <div key={m.id} className="studio-item">
                          <div>
                            <strong style={{ fontSize: "0.88rem" }}>
                              {m.title}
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
                              {m.summery}
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div>Hello World</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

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
                    if (!msg.readed) markRead(msg.id, true);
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
                      {!msg.readed && <span className="studio-dot" />}
                      <span
                        style={{
                          fontWeight: msg.readed ? 500 : 800,
                          fontSize: "0.92rem",
                        }}
                      >
                        {msg.Fname}
                      </span>
                    </div>
                    <span
                      className="studio-mono"
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {msg.sentOn}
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
                    {msg.Fname}
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.82rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {msg.detail}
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
                        {activeMessage.sentOn}
                      </span>
                      <h2
                        style={{
                          margin: "0.45rem 0 0.2rem",
                          fontSize: "1.2rem",
                          fontWeight: 800,
                        }}
                      >
                        {activeMessage.Fname}
                      </h2>
                      <div
                        className="studio-mono"
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {activeMessage.Fname} &lt;{activeMessage.email}&gt;
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "0.45rem" }}>
                      <button
                        type="button"
                        onClick={() =>
                          markRead(activeMessage.id, !activeMessage.readed)
                        }
                        className="studio-btn studio-btn-ghost"
                        style={{ padding: "0.48rem" }}
                        title={
                          activeMessage.readed ? "Mark unread" : "Mark read"
                        }
                      >
                        {activeMessage.readed ? (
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

                  <div className="studio-quote">{activeMessage.detail}</div>

                  <a
                    href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(
                      activeMessage.Fname,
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
      {/* <div className="inView">
        <div className="inViewProject"></div>
      </div> */}
    </div>
  );
}
