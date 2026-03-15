import { useState, useRef } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const timerRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const startHideTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setStatus("");
    }, 15000); // 15 seconds
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully ✅");
        setFormData({ name: "", email: "", message: "" });
        startHideTimer(); // ✅ timer only here
      } else {
        setStatus("Something went wrong ❌");
        startHideTimer();
      }
    } catch (error) {
      setStatus("Server error ❌");
      startHideTimer();
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "120px 20px",
        background: "linear-gradient(180deg, #0d1626 0%, #0b1422 100%)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={headingStyle}>Let's Connect</h2>

      <p style={subText}>
        I'm always open to discussing new opportunities, collaborations, or just
        a tech conversation.
      </p>

      <div style={cardContainer}>
        <a
          href="mailto:sufiyanwaseem729@gmail.com"
          style={cardStyle}
          className="contact-card"
        >
          <div style={iconStyle}>
            <FaEnvelope size={28} />
          </div>
          <h3>Email</h3>
          <p style={cardText}>sufiyanwaseem729@gmail.com</p>
        </a>

        <a
          href="https://www.linkedin.com/in/sufiyan-waseem"
          target="_blank"
          rel="noreferrer"
          style={cardStyle}
          className="contact-card"
        >
          <div style={iconStyle}>
            <FaLinkedin size={28} color="#0A66C2" />
          </div>
          <h3>LinkedIn</h3>
          <p style={cardText}>Connect Professionally</p>
        </a>

        <a
          href="https://github.com/sufiyan-waseem"
          target="_blank"
          rel="noreferrer"
          style={cardStyle}
          className="contact-card"
        >
          <div style={iconStyle}>
            <FaGithub size={28} />
          </div>
          <h3>GitHub</h3>
          <p style={cardText}>View My Code</p>
        </a>

        <a href="tel:+916396720761" style={cardStyle} className="contact-card">
          <div style={iconStyle}>
            <FaPhone size={28} color="#22c55e" />
          </div>
          <h3>Phone</h3>
          <p style={cardText}>+91 6396720761</p>
        </a>
      </div>

      <div
        style={{ marginTop: "80px", maxWidth: "600px", marginInline: "auto" }}
      >
        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            style={textareaStyle}
          />

          <button type="submit" style={buttonStyle}>
            Send Message
          </button>

          {status && <p style={{ marginTop: "15px" }}>{status}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;

/* Styles same as before */

const headingStyle = {
  fontSize: "36px",
  marginBottom: "15px",
};

const subText = {
  color: "#94a3b8",
  maxWidth: "600px",
  margin: "0 auto 60px auto",
  lineHeight: "1.6",
};

const cardContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "30px",
  maxWidth: "1000px",
  margin: "0 auto",
};

const cardStyle = {
  background: "#111827",
  padding: "40px 20px",
  borderRadius: "15px",
  textDecoration: "none",
  color: "white",
  transition: "0.4s ease",
  border: "1px solid #1f2937",
};

const iconStyle = {
  fontSize: "30px",
  marginBottom: "15px",
};

const cardText = {
  color: "#94a3b8",
  fontSize: "14px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #1f2937",
  background: "#111827",
  color: "white",
};

const textareaStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #1f2937",
  background: "#111827",
  color: "white",
};

const buttonStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
};
