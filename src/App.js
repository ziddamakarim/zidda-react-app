import React, { useState, useEffect } from "react";
import "./App.css";

const skills = [
  { name: "HTML5", level: 90, color: "#e34f26" },
  { name: "CSS3", level: 85, color: "#1572b6" },
  { name: "JavaScript", level: 80, color: "#f7df1e" },
  { name: "React", level: 75, color: "#61dafb" },
  { name: "Node.js", level: 65, color: "#339933" },
  { name: "Git", level: 80, color: "#f05032" },
];

const projects = [
  {
    title: "Todo App",
    description: "Aplikasi manajemen tugas dengan fitur tambah, hapus, dan tandai selesai menggunakan React Hooks.",
    tech: ["React", "CSS", "LocalStorage"],
    emoji: "✅",
  },
  {
    title: "Weather Dashboard",
    description: "Dashboard cuaca real-time yang menampilkan data cuaca kota berdasarkan input pengguna.",
    tech: ["React", "API", "JavaScript"],
    emoji: "🌤️",
  },
  {
    title: "Portfolio Website",
    description: "Website portofolio responsif yang di-deploy ke Vercel menggunakan React.",
    tech: ["React", "Vercel", "GitHub"],
    emoji: "🚀",
  },
];

function SkillBar({ name, level, color, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(level), delay);
    return () => clearTimeout(timer);
  }, [level, delay]);

  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <div className="project-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="project-emoji">{project.emoji}</div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      <div className="project-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-badge">{t}</span>
        ))}
      </div>
    </div>
  );
}

function Navbar({ active, setActive }) {
  const links = ["Beranda", "Keahlian", "Proyek", "Kontak"];
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-dot" />
        <span>ReactApp</span>
      </div>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l}>
            <button
              className={`nav-btn ${active === l ? "active" : ""}`}
              onClick={() => setActive(l)}
            >
              {l}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function App() {
  const [active, setActive] = useState("Beranda");
  const [formData, setFormData] = useState({ nama: "", email: "", pesan: "" });
  const [submitted, setSubmitted] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ nama: "", email: "", pesan: "" });
  };

  return (
    <div className="app">
      <Navbar active={active} setActive={setActive} />

      <main className="main">
        {active === "Beranda" && (
          <section className="hero fade-in">
            <div className="hero-badge">
              <span className="pulse-dot" />
              Deployed on Vercel
            </div>
            <h1 className="hero-title">
              Halo, Selamat Datang<br />
              <span className="gradient-text">di React App</span> 🚀
            </h1>
            <p className="hero-sub">
              Aplikasi ini dibuat dengan <strong>React</strong> dan di-deploy ke{" "}
              <strong>Vercel</strong> sebagai tugas praktikum.
              Source code tersedia di <strong>GitHub</strong>.
            </p>
            <div className="hero-clock">
              🕐 {time.toLocaleTimeString("id-ID")} — {time.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </div>
            <div className="hero-cards">
              <div className="info-card">
                <div className="info-icon">⚛️</div>
                <div className="info-label">Framework</div>
                <div className="info-val">React 18</div>
              </div>
              <div className="info-card">
                <div className="info-icon">🌐</div>
                <div className="info-label">Hosting</div>
                <div className="info-val">Vercel</div>
              </div>
              <div className="info-card">
                <div className="info-icon">📦</div>
                <div className="info-label">Repository</div>
                <div className="info-val">GitHub</div>
              </div>
            </div>
            <div className="deploy-info">
              <div className="deploy-row">
                <span className="deploy-label">📁 Repository:</span>
                <code className="deploy-link">github.com/username/react-app</code>
              </div>
              <div className="deploy-row">
                <span className="deploy-label">🚀 Deployment:</span>
                <code className="deploy-link">react-app.vercel.app</code>
              </div>
            </div>
          </section>
        )}

        {active === "Keahlian" && (
          <section className="section fade-in">
            <h2 className="section-title">Tech Stack & Keahlian</h2>
            <p className="section-sub">Teknologi yang digunakan dalam pengembangan aplikasi ini</p>
            <div className="skills-grid">
              {skills.map((s, i) => (
                <SkillBar key={s.name} {...s} delay={i * 120} />
              ))}
            </div>
            <div className="stack-badges">
              {["React", "JavaScript", "HTML", "CSS", "Git", "Vercel", "GitHub", "VS Code"].map((t) => (
                <span key={t} className="stack-badge">{t}</span>
              ))}
            </div>
          </section>
        )}

        {active === "Proyek" && (
          <section className="section fade-in">
            <h2 className="section-title">Proyek Saya</h2>
            <p className="section-sub">Beberapa proyek yang telah dikerjakan</p>
            <div className="projects-grid">
              {projects.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} />
              ))}
            </div>
          </section>
        )}

        {active === "Kontak" && (
          <section className="section fade-in">
            <h2 className="section-title">Kontak</h2>
            <p className="section-sub">Kirim pesan atau hubungi saya</p>
            {submitted && (
              <div className="success-toast">✅ Pesan berhasil dikirim!</div>
            )}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nama">Nama Lengkap</label>
                <input
                  id="nama"
                  type="text"
                  placeholder="Masukkan nama Anda"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="pesan">Pesan</label>
                <textarea
                  id="pesan"
                  rows={4}
                  placeholder="Tulis pesan Anda..."
                  value={formData.pesan}
                  onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Kirim Pesan →</button>
            </form>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>⚛️ Dibuat dengan React · Di-deploy ke Vercel · Source di GitHub</p>
        <p className="footer-sub">Tugas Praktikum — {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
