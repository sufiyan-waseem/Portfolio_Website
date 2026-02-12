// index.js
// Main backend server file for portfolio projects API

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* ===============================
   Professional Project Data
================================ */

const projects = [
  {
    id: 1,
    title: "EV Charging Station & Booking Platform",
    description:
      "Full-stack EV charging slot booking system with authentication, admin dashboard, and real-time booking management.",
    tech: ["React", "Node.js (TypeScript)", "PostgreSQL"],
    github:
      "https://github.com/sufiyan-waseem/EV-Charging-Station-and-Booking-System",
    live: "#",
  },
  {
    id: 2,
    title: "CloudBox (Mini Google Drive)",
    description:
      "Cloud-based file storage platform with authentication, secure upload/download, and file management system.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com/sufiyan-waseem/CloudBox",
    live: "#",
  },
  {
    id: 3,
    title: "Hospital Management System",
    description:
      "Backend-driven hospital management system handling patients, appointments, and admin operations.",
    tech: ["Spring Boot", "MySQL"],
    github: "https://github.com/sufiyan-waseem/Project2_Hospital_manag_System",
    live: "#",
  },
  {
    id: 4,
    title: "Amazon Clone",
    description:
      "Responsive e-commerce frontend clone with dynamic cart functionality.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sufiyan-waseem/Project1",
    live: "#",
  },
];

/* ===============================
   Routes
================================ */

app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

app.get("/api/projects", (req, res) => {
  res.json(projects);
});

/* ===============================
   Server Start
================================ */

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
