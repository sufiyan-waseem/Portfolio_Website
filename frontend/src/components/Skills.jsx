// Skills.jsx
// This component shows my technical skills
// It helps recruiters quickly understand my tech stack

// Skills.jsx
// This section shows all technical skills in modern card format
// Each card includes skill name + short real usage description

function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "100px 20px",
        background: "linear-gradient(180deg, #0f172a 0%, #0d1626 100%)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        color: "white",
        textAlign: "center",
      }}
    >
      {/* Section Title */}
      <h2 style={{ fontSize: "36px", marginBottom: "50px" }}>My Tech Stack</h2>

      {/* Skills Grid Container */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        {/* ===== Skill Card ===== */}

        <SkillCard
          title="Java"
          desc="DSA Practice (LeetCode 50+ days) & Backend Logic"
        />

        <SkillCard
          title="SQL"
          desc="Complex Queries, Joins, Aggregations, DB Optimization"
        />

        <SkillCard title="Python" desc="Scripting & Academic Projects" />

        <SkillCard title="HTML" desc="Semantic & Structured Web Layouts" />

        <SkillCard title="CSS" desc="Responsive UI & Modern Styling" />

        <SkillCard
          title="JavaScript"
          desc="Frontend Logic & Dynamic Web Apps"
        />

        <SkillCard
          title="React.js"
          desc="Portfolio + Component-Based UI Development"
        />

        <SkillCard title="Node.js" desc="REST API Development" />

        <SkillCard
          title="Express.js"
          desc="Backend Routing & Middleware Handling"
        />

        <SkillCard title="TailwindCSS" desc="Utility-First Modern UI Design" />

        <SkillCard title="MySQL" desc="Relational Database Design" />

        <SkillCard
          title="MongoDB"
          desc="NoSQL Database Handling (MERN Stack)"
        />

        <SkillCard title="PostgreSQL" desc="Advanced Relational Database" />
      </div>
    </section>
  );
}

export default Skills;

/* ============================= */
/* Reusable Skill Card Component */
/* ============================= */

function SkillCard({ title, desc }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 15px 30px rgba(0,0,0,0.35)",
        transition: "0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-8px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0px)")
      }
    >
      {/* Skill Title */}
      <h3 style={{ color: "#22d3ee", marginBottom: "15px" }}>{title}</h3>

      {/* Skill Description */}
      <p style={{ fontSize: "14px", color: "#cbd5e1" }}>{desc}</p>
    </div>
  );
}
