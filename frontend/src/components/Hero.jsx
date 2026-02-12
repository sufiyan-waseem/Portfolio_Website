// Hero.jsx
// This component is for the top (hero) section of the portfolio
// It shows the name, role and a call-to-action button
import { useEffect, useState } from "react";

function Hero() {
  const roles = ["MERN Stack Developer", "Backend Developer", "Problem Solver"];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 20px",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT SIDE TEXT */}
        <div style={{ flex: 1, minWidth: "300px" }}>
          <h1
            style={{
              fontSize: "48px",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            Hi, I'm <span style={{ color: "#22d3ee" }}>Sufiyan Waseem</span>
          </h1>

          <h2
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              marginBottom: "30px",
              minHeight: "30px",
            }}
          >
            {roles[currentRole]}
          </h2>

          <p
            style={{
              maxWidth: "500px",
              color: "#94a3b8",
              marginBottom: "40px",
              lineHeight: "1.6",
            }}
          >
            I build scalable full-stack applications using modern technologies
            and focus on clean backend architecture and performance-driven
            systems.
          </p>

          <div style={{ display: "flex", gap: "20px" }}>
            <a href="#projects" style={primaryBtn}>
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              style={secondaryBtn}
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div
          style={{
            flex: 1,
            minWidth: "300px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            src="/profile.png"
            alt="Sufiyan Waseem"
            style={{
              width: "340px",
              height: "340px",
              objectFit: "cover",
              objectPosition: "center 19%", // 👈 Perfect balance
              borderRadius: "50%",
              border: "4px solid #22d3ee",
              boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;

/* ===== Button Styles ===== */

const primaryBtn = {
  background: "#22d3ee",
  color: "black",
  padding: "12px 25px",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: "600",
  transition: "0.3s ease",
};

const secondaryBtn = {
  border: "1px solid #22d3ee",
  color: "#22d3ee",
  padding: "12px 25px",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: "600",
  transition: "0.3s ease",
};
