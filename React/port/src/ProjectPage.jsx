import { View, X, Zap } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import "./portfolio.css";
import { Base_URL } from "./url.js";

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

function Projects() {
  const navigate = useNavigate();
  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [selectedTechId, setSelectedTechId] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState([]);
  const [showProject, setShowProject] = useState(false);
  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${Base_URL}/GetProject.php`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const grouped = groupProjectsById(Array.isArray(data) ? data : []);
      setProjects(grouped);
    } catch (err) {
      console.error(err);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const visibleProjects =
    activeProjectFilter === "all"
      ? projects
      : projects.filter((item) => {
          const needle = activeProjectFilter.toLowerCase();
          const tags = Array.isArray(item.tags) ? item.tags : [];
          return (
            (item.techName && item.techName.toLowerCase().includes(needle)) ||
            (item.title && item.title.toLowerCase().includes(needle)) ||
            (item.category && item.category.toLowerCase().includes(needle)) ||
            tags.some((t) => String(t).toLowerCase().includes(needle))
          );
        });
  const GetProject = async (id) => {
    if (id === undefined || id === null || id === "") {
      console.warn("GetProject called without a valid id");
      return [];
    }

    try {
      const query = new URLSearchParams({ id: String(id) }).toString();
      const response = await fetch(`${Base_URL}/GetProjectById.php?${query}`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const grouped = groupProjectsById(Array.isArray(data) ? data : []);
      setSelectedProject(grouped);
      console.log(grouped);
      return data;
    } catch (err) {
      console.error(err);
      return [];
    } finally {
      setShowProject(true);
    }
  };
  return (
    <div className="portfolio-root theme-dark">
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
            color: "#fff",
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

          {loading ? (
            <p className="mono" style={{ color: "var(--text-muted)" }}>
              Loading projects...
            </p>
          ) : visibleProjects.length === 0 ? (
            <p className="mono" style={{ color: "var(--text-muted)" }}>
              No projects found.
            </p>
          ) : (
            <div className="projects-grid">
              {visibleProjects.map((project) => {
                const tags = Array.isArray(project.tags) ? project.tags : [];
                const imageSrc = project.metrics
                  ? `${Base_URL}/${String(project.metrics).replace(/^\/+/, "")}`
                  : null;

                return (
                  <article
                    key={project.id}
                    className={`glass-card glass-card-interactive project-card ${
                      project.id === selectedTechId ? "highlighted" : ""
                    }`}
                  >
                    <div>
                      <div className="project-card-top">
                        <div className="project-tech-info">
                          <div className="project-icon-box">
                            {project.icon ? (
                              <img
                                src={`${Base_URL}/${project.icon}`}
                                alt={project.title}
                              />
                            ) : (
                              <Zap size={16} />
                            )}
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
                              {project.techName} Focus
                            </span>
                            {project.category && (
                              <span
                                style={{
                                  fontSize: "0.76rem",
                                  color: "var(--text-muted)",
                                }}
                              >
                                {project.category}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => GetProject(project.id)}
                          title="Spotlight in Hero Halo"
                          className="btn btn-ghost"
                          style={{ padding: "0.45rem" }}
                        >
                          <View size={15} />
                        </button>
                      </div>

                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-desc">{project.summery}</p>
                    </div>

                    <div className="project-bottom">
                      <div className="project-metrics mono">
                        <Zap size={14} />
                        <span>used tech stacks</span>
                      </div>
                      <div className="tag-group">
                        {tags.map((tag, idx) => (
                          <span
                            key={`${project.id}-${tag}-${idx}`}
                            className="code-tag mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
      {showProject && (
        <div className="inViewContainer">
          <MdClose
            color="red"
            size={24}
            style={{ position: "absolute", top: "10px", left: "10px" }}
            onClick={() => setShowProject(false)}
          />
          <div>
            {selectedProject && (
              <>
                {selectedProject.map((pro, index) => (
                  <div className="inView" key={index}>
                    <div className="description">
                      <article>
                        <div>
                          <div className="project-card-top">
                            <div className="project-tech-info">
                              <div className="project-icon-box">
                                <img src={`${Base_URL}/${pro.icon}`} alt="" />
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
                                  {pro.techName} Focus
                                </span>
                                <span
                                  style={{
                                    fontSize: "0.76rem",
                                    color: "var(--text-muted)",
                                  }}
                                >
                                  {pro.category}
                                </span>
                              </div>
                            </div>
                          </div>

                          <h3 className="project-title">{pro.title}</h3>
                          <p className="project-desc">{pro.summery}</p>
                        </div>

                        <div className="project-bottom">
                          <div className="project-metrics mono">
                            <Zap size={14} />
                            <span>used tech stacks</span>
                          </div>
                          <div className="tag-group">
                            {pro.tags.map((tag, idx) => (
                              <span key={idx} className="code-tag mono">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="imageContainer">
                      <img src={`${Base_URL}/${pro.image}`} alt="" />
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
