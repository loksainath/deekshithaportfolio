import React from "react";
import { useState, useMemo } from "react";
import { Github, Linkedin, Mail, ExternalLink, Code2, Star, Trophy, BookOpen, TerminalSquare, Sun, Moon, Download } from "lucide-react";
import { motion } from "framer-motion";

// --- Data (customize as needed) ---
const data = {
  name: "Deekshitha Kalla",
  tagline: "Python Developer | AI & Web Enthusiast | Problem Solver",
  email: "deekshithakalla@gmail.com",
  phone: "+91-8121290859",
  location: "Vivekananda Nagar, Madhapur, Telangana",
  links: {
    github: "https://github.com/kalladeekshitha",
    linkedin: "https://www.linkedin.com/in/deekshitha-kalla-9b72a9300/",
    leetcode: "https://leetcode.com/deekshithakalla",
    codechef: "https://www.codechef.com/users/deekshithakalla",
    codeforces: "https://codeforces.com/profile/deekshithakalla",
    smartinterviews: "https://smartinterviews.in/deekshithakalla",
  },
  summary:
    "Motivated and adaptive computer science student with strong programming skills in Python and hands-on experience in web development and automation. Passionate about learning emerging technologies, problem-solving, and building efficient software solutions. Seeking an entry-level opportunity to contribute to innovative projects in a dynamic environment.",
  skills: {
    languages: ["Python", "SQL", "R"],
    web: ["HTML", "CSS", "React.js (Basic)", "Node.js (Basic)"],
    tools: ["VS Code", "Jupyter Notebook"],
    soft: ["Time Management", "Problem Solving", "Team Collaboration", "Adaptability", "Continuous Learning"],
  },
  projects: [
    {
      name: "Gmail Notification to WhatsApp Alert",
      stack: ["Python", "Flask", "IMAP", "Twilio API"],
      desc:
        "Automation system to read Gmail and send instant WhatsApp alerts with integrated spam filtering and AI summarization for real-time delivery.",
      links: [{ label: "GitHub", href: "#" }],
    },
    {
      name: "Detection of Cyber-Bullying on Social Media",
      stack: ["ReactJS", "Python", "Machine Learning"],
      desc:
        "ML-powered web system for detecting abusive or fraudulent social media posts using NLP preprocessing, text classification, and sentiment analysis.",
      links: [{ label: "GitHub", href: "#" }],
    },
    {
      name: "Department Menu Bot",
      stack: ["HTML", "CSS", "JavaScript"],
      desc:
        "Web-based bot to display department-wise menus and updates for students through an interactive interface.",
      links: [{ label: "Live Demo", href: "#" }],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science and Data Science",
      org: "Marri Laxman Reddy Institute of Technology and Management, Dundigal",
      meta: "CGPA: 8.63 / 10.00 | Expected Nov 2025",
    },
    {
      degree: "Intermediate (MPC)",
      org: "Narayana Junior College, Hi-Tech City",
      meta: "Percentage: 94.9% (2022)",
    },
    {
      degree: "SSC (10th Grade)",
      org: "Swami Vivekananda High School, V.V. Nagar",
      meta: "GPA: 10.0 / 10.0 (2020)",
    },
  ],
  certs: [
    "Python (Basic) – HackerRank",
    "Structured Query Language (SQL) (Foundation) – StudySection",
    "R Programming (Foundation) – StudySection",
  ],
  cp: [
    { site: "LeetCode", value: "Rating 1514 | 300+ solved", href: "https://leetcode.com/deekshithakalla" },
    { site: "CodeChef", value: "Rating 1095", href: "https://www.codechef.com/users/deekshithakalla" },
    { site: "Codeforces", value: "Rating 655", href: "https://codeforces.com/profile/deekshithakalla" },
    { site: "Smart Interviews", value: "Score 19,738 | Rank 9,604", href: "https://smartinterviews.in/deekshithakalla" },
  ],
};

// --- Small UI helpers ---
const Section = ({ id, title, icon, children }) => (
  <section id={id} className="scroll-mt-24">
    <motion.h2
      className="text-2xl md:text-3xl font-semibold mb-4 flex items-center gap-2"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {icon}
      {title}
    </motion.h2>
    {children}
  </section>
);

const Pill = ({ children }) => (
  <span className="px-3 py-1 rounded-full border text-sm leading-none bg-white/5 border-black/10 dark:border-white/10">
    {children}
  </span>
);

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const themeClass = useMemo(() => (dark ? "dark" : ""), [dark]);

  return (
    <div className={`${themeClass}`}>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        {/* Nav */}
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-gray-900/40 border-b border-black/5 dark:border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="#home" className="font-semibold tracking-wide">
              <span className="hidden sm:inline">{data.name}</span>
              <span className="sm:hidden">DK</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#about" className="hover:opacity-80">About</a>
              <a href="#projects" className="hover:opacity-80">Projects</a>
              <a href="#skills" className="hover:opacity-80">Skills</a>
              <a href="#cp" className="hover:opacity-80">Competitive</a>
              <a href="#education" className="hover:opacity-80">Education</a>
              <a href="#certs" className="hover:opacity-80">Certifications</a>
              <a href="#contact" className="hover:opacity-80">Contact</a>
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="#resume"
                className="hidden sm:inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
                title="Download Resume PDF"
              >
                <Download className="w-4 h-4" /> Resume
              </a>
              <button
                onClick={() => setDark((d) => !d)}
                className="p-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Toggle theme"
                title="Toggle theme"
              >
                {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section id="home" className="max-w-6xl mx-auto px-4 pt-12 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl p-6 md:p-10 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10 shadow-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{data.name}</h1>
                <p className="mt-2 text-lg md:text-xl opacity-80">{data.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={`mailto:${data.email}`} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
                    <Mail className="w-4 h-4" /> {data.email}
                  </a>
                  <a href={data.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                  <a href={data.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <main className="max-w-6xl mx-auto px-4 pb-16 space-y-12">
          {/* About */}
          <Section id="about" title="About" icon={<BookOpen className="w-6 h-6" />}> 
            <p className="opacity-90 leading-relaxed">{data.summary}</p>
          </Section>

          {/* Projects */}
          <Section id="projects" title="Projects" icon={<Code2 className="w-6 h-6" />}> 
            <div className="grid md:grid-cols-2 gap-6">
              {data.projects.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-2xl p-5 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">{p.stack.map((s) => <Pill key={s}>{s}</Pill>)}</div>
                  <p className="mt-3 text-sm opacity-90 leading-relaxed">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {p.links?.map((l) => (
                      <a key={l.label} href={l.href} className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
                        <ExternalLink className="w-4 h-4" /> {l.label}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* Skills */}
          <Section id="skills" title="Skills" icon={<TerminalSquare className="w-6 h-6" />}> 
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl p-5 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10">
                <h4 className="font-semibold mb-3">Programming Languages</h4>
                <div className="flex flex-wrap gap-2">{data.skills.languages.map((s) => <Pill key={s}>{s}</Pill>)}</div>
                <h4 className="font-semibold mt-5 mb-3">Web Technologies</h4>
                <div className="flex flex-wrap gap-2">{data.skills.web.map((s) => <Pill key={s}>{s}</Pill>)}</div>
              </div>
              <div className="rounded-2xl p-5 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10">
                <h4 className="font-semibold mb-3">Developer Tools</h4>
                <div className="flex flex-wrap gap-2">{data.skills.tools.map((s) => <Pill key={s}>{s}</Pill>)}</div>
                <h4 className="font-semibold mt-5 mb-3">Soft Skills</h4>
                <div className="flex flex-wrap gap-2">{data.skills.soft.map((s) => <Pill key={s}>{s}</Pill>)}</div>
              </div>
            </div>
          </Section>

          {/* Competitive Programming */}
          <Section id="cp" title="Competitive Programming" icon={<Trophy className="w-6 h-6" />}> 
            <div className="grid md:grid-cols-2 gap-6">
              {data.cp.map((c) => (
                <a key={c.site} href={c.href} target="_blank" rel="noreferrer" className="rounded-2xl p-5 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{c.site}</h4>
                      <p className="opacity-80 text-sm mt-1">{c.value}</p>
                    </div>
                    <Star className="w-5 h-5 opacity-70" />
                  </div>
                </a>
              ))}
            </div>
          </Section>

          {/* Education */}
          <Section id="education" title="Education" icon={<BookOpen className="w-6 h-6" />}> 
            <div className="space-y-4">
              {data.education.map((e) => (
                <div key={e.degree} className="rounded-2xl p-5 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10">
                  <h4 className="font-semibold">{e.degree}</h4>
                  <p className="opacity-80">{e.org}</p>
                  <p className="opacity-70 text-sm mt-1">{e.meta}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Certifications */}
          <Section id="certs" title="Certifications" icon={<Trophy className="w-6 h-6" />}> 
            <ul className="grid md:grid-cols-2 gap-4 list-disc pl-6">
              {data.certs.map((c) => (
                <li key={c} className="marker:text-current opacity-90">{c}</li>
              ))}
            </ul>
          </Section>

          {/* Contact */}
          <Section id="contact" title="Contact" icon={<Mail className="w-6 h-6" />}> 
            <div className="rounded-2xl p-6 bg-white/60 dark:bg-white/5 border border-black/10 dark:border-white/10">
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"><Mail className="w-4 h-4" /> {data.email}</a>
                <a href={data.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"><Linkedin className="w-4 h-4" /> LinkedIn</a>
                <a href={data.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"><Github className="w-4 h-4" /> GitHub</a>
              </div>
              <p className="opacity-70 text-sm mt-3">{data.location} • {data.phone}</p>
            </div>
          </Section>

          {/* Hidden resume anchor - replace href with hosted PDF link when deployed */}
          <a id="resume" href="/resume.pdf" className="hidden">Resume</a>
        </main>

        <footer className="border-t border-black/5 dark:border-white/10 py-8 text-center text-sm opacity-70">
          © {new Date().getFullYear()} {data.name}. Built with React + Tailwind.
        </footer>
      </div>
    </div>
  );
}
