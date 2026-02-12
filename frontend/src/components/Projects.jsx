// Projects.jsx
// Professional animated project showcase section

import { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.log(err));

    setTimeout(() => {
      setVisible(true);
    }, 200);
  }, []);

  return (
    <section
      id="projects"
      style={{
        padding: "100px 20px",
        background: "linear-gradient(180deg, #0b1422 0%, #09121e 100%)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "36px", marginBottom: "60px" }}>
        Featured Projects
      </h2>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "30px",
        }}
      >
        {projects.map((project) => (
          <div
            key={project._id}
            style={{
              background: "#1f2937",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
              transition: "0.4s ease",
              transform: visible ? "translateY(0)" : "translateY(40px)",
              opacity: visible ? 1 : 0,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-10px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            {/* Project Title */}
            <h3 style={{ color: "#22d3ee", marginBottom: "15px" }}>
              {project.title}
            </h3>

            {/* Description */}
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "14px",
                marginBottom: "20px",
                minHeight: "60px",
              }}
            >
              {project.description}
            </p>

            {/* Dynamic Tech Stack Badges */}
            <div style={{ marginBottom: "20px" }}>
              {project.techStack &&
                project.techStack.map((techItem, index) => (
                  <span key={index} style={badge}>
                    {techItem}
                  </span>
                ))}
            </div>

            {/* Buttons */}
            <div
              style={{ display: "flex", gap: "10px", justifyContent: "center" }}
            >
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button style={buttonStyle}>GitHub</button>
                </a>
              )}

              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noreferrer">
                  <button style={liveButton}>Live</button>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

/* ============================= */
/* Reusable Styles */
/* ============================= */

const badge = {
  background: "#0ea5e9",
  color: "white",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "12px",
  marginRight: "8px",
  marginBottom: "8px",
  display: "inline-block",
};

const buttonStyle = {
  background: "#22d3ee",
  color: "black",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};

const liveButton = {
  background: "#6366f1",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};
