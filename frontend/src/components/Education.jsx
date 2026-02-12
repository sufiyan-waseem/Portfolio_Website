import { useEffect, useState } from "react";

function Education() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setVisible(true);
    }, 200);
  }, []);

  return (
    <section
      id="education"
      style={{
        padding: "120px 20px",
        background: "linear-gradient(180deg, #0f172a 0%, #111827 100%)",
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
        Education
      </h2>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "40px"
        }}
      >

        {/* ===== B.Tech Card ===== */}
        <div
          style={cardStyle(visible)}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-8px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <div style={headerStyle}>
            <img src="/kiet.png" alt="KIET" style={logoStyle} />
            <div>
              <h3 style={titleStyle}>
                B.Tech – Information Technology
              </h3>
              <p style={subText}>
                KIET Group of Institutions
              </p>
              <p style={yearText}>
                2023 – 2026 | Final Year
              </p>
            </div>
          </div>

          <p style={descText}>
            Currently focusing on full-stack development, backend architecture,
            and scalable application design.
          </p>
        </div>


        {/* ===== Diploma Card ===== */}
        <div
          style={cardStyle(visible)}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-8px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <div style={headerStyle}>
            <img src="/bteup.png" alt="BTEUP" style={logoStyle} />
            <div>
              <h3 style={titleStyle}>
                Diploma – Chemical Engineering
              </h3>
              <p style={subText}>
                State Board of Technical Education (UPBTE)
              </p>
              <p style={yearText}>
                Completed Prior to B.Tech
              </p>
            </div>
          </div>

          <p style={descText}>
            Developed strong fundamentals in engineering concepts,
            analytical thinking, and structured problem solving.
          </p>
        </div>


        {/* ===== High School Card ===== */}
        <div
          style={cardStyle(visible)}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-8px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <div style={headerStyle}>
            <img src="/upboard.png" alt="UP Board" style={logoStyle} />
            <div>
              <h3 style={titleStyle}>
                High School – UP Board
              </h3>
              <p style={subText}>
                SBS Inter College
              </p>
              <p style={yearText}>
                Completed
              </p>
            </div>
          </div>

          <p style={descText}>
            Built strong academic foundation in science and mathematics
            with discipline and consistency.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Education;


/* ===== STYLES ===== */

const cardStyle = (visible) => ({
  background: "#1e293b",
  padding: "35px",
  borderRadius: "16px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  transition: "0.4s ease",
  transform: visible ? "translateY(0)" : "translateY(40px)",
  opacity: visible ? 1 : 0
});

const headerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
  marginBottom: "20px"
};

const logoStyle = {
  width: "60px",
  height: "60px",
  borderRadius: "12px",
  background: "white",
  padding: "6px",
  objectFit: "contain",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
};

const titleStyle = {
  color: "#22d3ee",
  fontSize: "22px",
  marginBottom: "5px"
};

const subText = {
  color: "#cbd5e1",
  marginBottom: "5px"
};

const yearText = {
  color: "#94a3b8",
  fontSize: "14px"
};

const descText = {
  color: "#e2e8f0",
  lineHeight: "1.6"
};
