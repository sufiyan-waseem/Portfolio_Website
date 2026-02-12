import { useEffect, useState } from "react";

function Experience() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setVisible(true);
    }, 200);
  }, []);

  return (
    <section
      id="experience"
      style={{
        padding: "120px 20px",
        background: "linear-gradient(180deg, #09121e 0%, #08101a 100%)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        color: "white",
        textAlign: "center"
      }}
    >
      <h2
        style={{
          fontSize: "38px",
          marginBottom: "80px",
          fontWeight: "700"
        }}
      >
        Experience
      </h2>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "40px",
            borderRadius: "16px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
            transition: "0.4s ease",
            transform: visible ? "translateY(0)" : "translateY(40px)",
            opacity: visible ? 1 : 0
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-8px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <h3 style={{ color: "#22d3ee", fontSize: "22px", marginBottom: "10px" }}>
            Web Developer Intern
          </h3>

          <p style={{ color: "#cbd5e1", marginBottom: "6px" }}>
            InternPe (Remote)
          </p>

          <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "25px" }}>
            
          </p>

          <ul
            style={{
              textAlign: "left",
              maxWidth: "700px",
              margin: "0 auto",
              color: "#e2e8f0",
              lineHeight: "1.8"
            }}
          >
            <li>Contributed to front-end development using HTML, CSS, and JavaScript.</li>
            <li>Designed responsive features for seamless cross-device experience.</li>
            <li>Assisted in debugging, testing, and optimizing code for performance.</li>
            <li>Collaborated with developers and designers to analyze requirements and deliver solutions.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;
