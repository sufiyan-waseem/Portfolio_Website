// About.jsx
// This component shows information about me
// About.jsx
// Professional About Section with animation

// About.jsx
// Premium Animated About Section
// About.jsx
// Premium MERN-focused About Section with real animation + hover effects

import { useEffect, useState } from "react";

function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  return (
    <section
      id="about"
      style={{
        padding: "120px 20px",
        background: "linear-gradient(135deg, #0f172a, #111827)",
        color: "white"
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "70px",
          alignItems: "center"
        }}
      >
        {/* LEFT SIDE - Animated Text */}
        <div
          style={{
            transform: visible ? "translateY(0)" : "translateY(60px)",
            opacity: visible ? 1 : 0,
            transition: "all 0.9s ease"
          }}
        >
          <h2
            style={{
              fontSize: "42px",
              marginBottom: "30px",
              background: "linear-gradient(90deg,#22d3ee,#6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            About Me
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.8",
              color: "#cbd5e1",
              marginBottom: "25px"
            }}
          >
            I am a MERN Stack Developer focused on building scalable,
            production-ready web applications.
          </p>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.8",
              color: "#94a3b8"
            }}
          >
            My expertise lies in React.js, Node.js, Express.js, and MongoDB.
            I enjoy designing clean backend APIs and crafting modern,
            responsive user interfaces.
          </p>
        </div>

        {/* RIGHT SIDE - Animated Cards */}
        <div
          style={{
            transform: visible ? "translateY(0)" : "translateY(60px)",
            opacity: visible ? 1 : 0,
            transition: "all 1s ease"
          }}
        >
          <InfoCard
            title="Full Stack Development"
            desc="React.js, Node.js, Express.js, MongoDB"
          />

          <InfoCard
            title="Backend Engineering"
            desc="REST APIs, Authentication, Database Design"
          />

          <InfoCard
            title="Problem Solving"
            desc="Data Structures, System Thinking"
          />
        </div>
      </div>
    </section>
  );
}

export default About;


/* ============================= */
/* Reusable Info Card Component */
/* ============================= */

function InfoCard({ title, desc }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "25px",
        borderRadius: "14px",
        marginBottom: "25px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        transition: "all 0.3s ease",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px)";
        e.currentTarget.style.boxShadow =
          "0 20px 40px rgba(34,211,238,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 10px 25px rgba(0,0,0,0.4)";
      }}
    >
      <h3
        style={{
          color: "#22d3ee",
          marginBottom: "12px"
        }}
      >
        {title}
      </h3>

      <p style={{ color: "#94a3b8" }}>{desc}</p>
    </div>
  );
}
