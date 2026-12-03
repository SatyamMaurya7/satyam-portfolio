
"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Menu,
  X,
  BrainCircuit,
  Layers3,
  Mail,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
  Database,
  Server, 
  Globe,
  Terminal,
  Cpu,
  CalendarDays,
  Music2,
  ShieldCheck,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Coding Profiles", href: "#coding" },
  { label: "Contact", href: "#contact" },
];

const fallbackSkills: Record<string, string[]> = {
  "Programming Languages": ["C", "C++", "Java", "JavaScript", "Python"],
  Frontend: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "REST APIs", "Flask"],
  Database: ["MongoDB", "MySQL", "SQL"],
  "AI and ML": [
    "Machine Learning",
    "Generative AI",
    "RAG",
    "NLP",
    "Transformers",
    "TensorFlow",
    "OpenCV",
  ],
  "Core Computer Science": [
    "Operating Systems",
    "OOP",
    "DBMS",
    "Data Structures",
    "Algorithms",
    "Computer Networks",
  ],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
  Communication: [
    "English",
    "Hindi",
    "Technical Communication",
    "Team Collaboration",
  ],
};

const skillCategoryAliases: Record<string, string> = {
  "Frontend Development": "Frontend",
  "Backend Development": "Backend",
  Databases: "Database",
  "AI & Machine Learning": "AI and ML",
  "Tools & Platforms": "Tools",
  "Languages & Communication": "Communication",
};

type Project = {
  id: string;
  title: string;
  subtitle: string | null;
  description: string;
  highlights: string[] | null;
  technologies: string[] | null;
  github_url: string | null;
  live_url: string | null;
  image_url: string | null;
  is_featured: boolean;
  is_visible: boolean;
  sort_order: number;
};

type Experience = {
  id: string;
  role: string;
  organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  technologies: string[];
  is_current: boolean;
  is_visible: boolean;
  sort_order: number;
};

const fallbackProjects: Project[] = [
  {
    id: "soundhive",
    title: "SoundHive",
    subtitle: "AI-Based Emotion Music Recommendation System",
    description:
      "Developed an AI-powered music recommendation platform that uses facial emotion recognition to suggest music based on the user's detected emotional state. Users can explore playlists, like songs, and enjoy personalized music recommendations.",
    highlights: [
      "Facial emotion detection",
      "Personalized music recommendations",
      "Playlist and song management",
    ],
    technologies: [
      "React.js", "Flask", "MongoDB", "OpenCV", "TensorFlow", "JWT",
    ],
    github_url: "https://github.com/SatyamMaurya7/SoundHive-Music",
    live_url: null,
    image_url: null,
    is_featured: true,
    is_visible: true,
    sort_order: 1,
  },
  {
    id: "quizzity",
    title: "Quizzity 2.0",
    subtitle: "Online Quiz & Assessment Platform",
    description:
      "Building a full-stack quiz and assessment platform designed to make online learning more interactive. It focuses on quiz management, timed assessments, practice sessions, performance tracking, and personalized learning experiences.",
    highlights: [
      "Quiz creation and management",
      "Timed exams and practice mode",
      "User authentication and performance tracking",
    ],
    technologies: [
      "Next.js", "JavaScript", "Node.js", "MongoDB", "REST APIs", "JWT",
    ],
    github_url: "https://github.com/SatyamMaurya7/Quizzity",
    live_url: null,
    image_url: null,
    is_featured: true,
    is_visible: true,
    sort_order: 2,
  },
  {
    id: "process-injection",
    title: "Process Injection Attack & Detection",
    subtitle: null,
    description:
      "Developed a machine-learning-based approach to identify suspicious process injection behavior using Windows API call features and a Random Forest classification model.",
    highlights: [],
    technologies: [
      "Python", "Machine Learning", "Random Forest", "Windows API",
    ],
    github_url: null,
    live_url: null,
    image_url: null,
    is_featured: false,
    is_visible: true,
    sort_order: 3,
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [skillsByCategory, setSkillsByCategory] =
    useState<Record<string, string[]>>(fallbackSkills);
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function loadSkills() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("skills")
        .select("name, category, sort_order")
        .eq("is_visible", true)
        .order("sort_order", { ascending: true });

      if (error) {
        console.error("Error loading skills:", error.message);
        return;
      }

      if (data && isMounted) {
        const grouped: Record<string, string[]> = {};

        data.forEach((skill) => {
          const category = skillCategoryAliases[skill.category] ?? skill.category;

          if (!grouped[category]) {
            grouped[category] = [];
          }

          grouped[category].push(skill.name);
        });

        setSkillsByCategory(grouped);
      }
    }

    loadSkills();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order", { ascending: true });

      if (error) {
        console.error("Error fetching projects:", error);
        return;
      }

      if (data) {
        setProjects(data as Project[]);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    const fetchExperiences = async () => {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("experiences")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order", { ascending: true });

      if (error) {
        console.error("Experience fetch error:", error);
        return;
      }

      setExperiences((data ?? []) as Experience[]);
    };

    fetchExperiences();
  }, []);

  return (
    <main>
      {/* NAVBAR */}
      <header className="site-header">
        <nav className="navbar container">
          <a href="#home" className="logo">
            Satyam<span>.</span>
          </a>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navigation.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="/resume" className="resume-btn" download>
            Resume <Download size={15} />
          </a>

          <button
            className="mobile-menu"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="availability">
                <span className="availability-dot" />
                Open to opportunities
              </div>

              <p className="eyebrow">HELLO, I'M SATYAM MAURYA</p>

              <h1>
                Building Intelligent
                <span className="gradient-text">
                  Solutions & Scalable
                </span>
                Applications.
              </h1>

              <p className="hero-description">
                I'm a Computer Science graduate passionate about
                full-stack development, artificial intelligence,
                and building meaningful digital experiences
                through technology.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="primary-btn">
                  Explore My Work <ArrowRight size={17} />
                </a>

                <a href="#contact" className="secondary-btn">
                  Let's Connect <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href="https://github.com/SatyamMaurya7"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/satyam-maurya-643b48258/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={20} />
                </a>

                <a href="mailto:mauryasatyam451@gmail.com" aria-label="Email">
                  <Mail size={20} />
                </a>
              </div>
            </motion.div>

            {/* CODE VISUAL */}
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <div className="visual-glow" />

              <div className="code-card">
                <div className="code-card-top">
                  <span className="window-dot" />
                  <span className="window-dot" />
                  <span className="window-dot" />
                  <span className="code-label">developer.js</span>
                </div>

                <div className="code-line">
                  <span className="code-purple">const</span>{" "}
                  developer = {"{"}
                </div>

                <div className="code-line code-indent">
                  <span className="code-blue">name:</span>{" "}
                  <span className="code-green">"Satyam Maurya"</span>,
                </div>

                <div className="code-line code-indent">
                  <span className="code-blue">role:</span>{" "}
                  <span className="code-green">"Software Developer"</span>,
                </div>

                <div className="code-line code-indent">
                  <span className="code-blue">interests:</span> [
                </div>

                <div className="code-line code-indent">
                  <span className="code-green">"Full-Stack Development"</span>,
                </div>

                <div className="code-line code-indent">
                  <span className="code-green">"Artificial Intelligence"</span>,
                </div>

                <div className="code-line code-indent">
                  <span className="code-green">"Problem Solving"</span>
                </div>

                <div className="code-line code-indent">],</div>

                <div className="code-line code-indent">
                  <span className="code-blue">mindset:</span>{" "}
                  <span className="code-green">"Always Learning"</span>
                </div>

                <div className="code-line">{"};"}</div>

                <div className="code-footer">
                  <Code2 size={13} style={{ display: "inline", marginRight: 7 }} />
                  Turning ideas into reality.
                </div>
              </div>
            </motion.div>
          </div>

          {/* QUICK HIGHLIGHTS */}
          <motion.div
            className="tech-strip"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="tech-card">
              <span className="tech-icon">
                <Code2 size={25} />
              </span>
              <div>
                <strong>Full-Stack Development</strong>
                <small>Building end-to-end applications</small>
              </div>
            </div>

            <div className="tech-card">
              <span className="tech-icon">
                <BrainCircuit size={25} />
              </span>
              <div>
                <strong>AI & Machine Learning</strong>
                <small>Exploring intelligent solutions</small>
              </div>
            </div>

            <div className="tech-card">
              <span className="tech-icon">
                <Layers3 size={25} />
              </span>
              <div>
                <strong>Problem Solving</strong>
                <small>Creating practical solutions</small>
              </div>
            </div>
          </motion.div>

          <div style={{ textAlign: "center", marginTop: "45px" }}>
            <a href="#about" style={{ color: "#9299aa", fontSize: "12px" }}>
              SCROLL TO EXPLORE <ArrowDown size={14} style={{ display: "inline", verticalAlign: "middle", marginLeft: "5px" }} />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about-section" id="about">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2 className="section-heading">
              About <span className="gradient-text inline-gradient">Me</span>
            </h2>
            <p className="section-description">
              A little introduction about my journey, interests,
              and what drives me as a developer.
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div
              className="about-main-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-icon">
                <Sparkles size={24} />
              </div>

              <h3>Turning Ideas Into Technology</h3>

              <p>
                I'm Satyam Maurya, a Computer Science graduate
                specializing in Artificial Intelligence and
                Machine Learning.
              </p>

              <p>
                I enjoy building full-stack web applications,
                exploring AI-powered solutions, and solving
                practical problems through programming.
                My experience includes working with modern
                web technologies, databases, and machine
                learning concepts.
              </p>

              <p>
                I'm continuously learning, improving my
                technical skills, and looking forward to
                contributing to meaningful software projects.
              </p>
            </motion.div>

            <div className="about-info-grid">
              <motion.div
                className="about-info-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <GraduationCap size={25} />
                <h3>Education</h3>
                <p>B.Tech – Computer Science & Engineering</p>
                <small>AI & Machine Learning | SRM University-AP</small>
              </motion.div>

              <motion.div
                className="about-info-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <BriefcaseBusiness size={25} />
                <h3>Research Experience</h3>
                <p>Machine Translation</p>
                <small>Research Internship · 2024</small>
              </motion.div>

              <motion.div
                className="about-info-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Code2 size={25} />
                <h3>Development</h3>
                <p>Full-Stack Applications</p>
                <small>Frontend & Backend</small>
              </motion.div>

              <motion.div
                className="about-info-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <BrainCircuit size={25} />
                <h3>Interests</h3>
                <p>AI & Machine Learning</p>
                <small>Intelligent Solutions</small>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section skills-section" id="skills">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">MY TECH STACK</p>
            <h2 className="section-heading">
              Skills & <span className="gradient-text inline-gradient">Technologies</span>
            </h2>
            <p className="section-description">
              My technical skills, development tools, and knowledge
              across computer science, artificial intelligence,
              and modern application development.
            </p>
          </motion.div>

          <div className="skills-grid">
            {/* Programming */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Terminal size={23} />
                <h3>Programming Languages</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Programming Languages"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Frontend */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Globe size={23} />
                <h3>Frontend Development</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Frontend"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Backend */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Server size={23} />
                <h3>Backend Development</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Backend"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Database */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Database size={23} />
                <h3>Databases</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Database"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* AI and ML */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <BrainCircuit size={23} />
                <h3>AI & Machine Learning</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["AI and ML"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Core CS */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Cpu size={23} />
                <h3>Core Computer Science</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Core Computer Science"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Tools */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Code2 size={23} />
                <h3>Tools & Platforms</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Tools"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Communication */}
            <motion.div className="skill-card" whileHover={{ y: -6 }}>
              <div className="skill-card-heading">
                <Mail size={23} />
                <h3>Languages & Communication</h3>
              </div>
              <div className="skill-tags">
                {(skillsByCategory["Communication"] ?? []).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section className="section journey-section" id="experience">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">MY JOURNEY</p>
            <h2 className="section-heading">
              Experience & <span className="gradient-text inline-gradient">Education</span>
            </h2>
            <p className="section-description">
              My academic background and research experience
              that have shaped my technical journey.
            </p>
          </motion.div>

          <div className="journey-grid">
            {/* EXPERIENCE */}
            <div className="journey-column">
              <div className="journey-column-title">
                <BriefcaseBusiness size={22} />
                <h3>Experience</h3>
              </div>

              <div className="timeline">
                {experiences.map((experience, index) => {
                  const formatDate = (date: string) => {
                    const [year, month, day] = date.split("-").map(Number);

                    return new Date(year, month - 1, day).toLocaleDateString(
                      "en-US",
                      { month: "long", year: "numeric" }
                    );
                  };

                  return (
                    <motion.div
                      key={experience.id}
                      className="timeline-card"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <span className="timeline-dot" />

                      <div className="timeline-date">
                        <CalendarDays size={15} />

                        {formatDate(experience.start_date)} –{" "}
                        {experience.is_current
                          ? "Present"
                          : experience.end_date
                            ? formatDate(experience.end_date)
                            : "Not specified"}
                      </div>

                      <h3>{experience.role}</h3>

                      <p className="timeline-company">
                        {experience.organization}
                      </p>

                      <p className="timeline-description">
                        {experience.description}
                      </p>

                      {experience.technologies?.length > 0 && (
                        <div className="timeline-tags">
                          {experience.technologies.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}

                {experiences.length === 0 && (
                  <p className="timeline-description">
                    No experience available currently.
                  </p>
                )}
              </div>
            </div>

            {/* EDUCATION */}
            <div className="journey-column">
              <div className="journey-column-title">
                <GraduationCap size={24} />
                <h3>Education</h3>
              </div>

              <div className="timeline">
                <motion.div
                  className="timeline-card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="timeline-dot" />

                  <div className="timeline-date">
                    <GraduationCap size={15} />
                    Undergraduate Degree
                  </div>

                  <h3>B.Tech – Computer Science & Engineering</h3>

                  <p className="timeline-company">
                    SRM University-AP
                  </p>

                  <p className="timeline-description">
                    Specialized in Artificial Intelligence and
                    Machine Learning, with an academic focus on
                    computer science fundamentals, software
                    development and intelligent technologies.
                  </p>

                  <ul className="timeline-points">
                    <li>
                      Developed knowledge of programming,
                      data structures and algorithms.
                    </li>
                    <li>
                      Studied core computer science subjects
                      including Operating Systems and DBMS.
                    </li>
                    <li>
                      Explored Artificial Intelligence,
                      Machine Learning and Natural Language Processing.
                    </li>
                  </ul>

                  <div className="timeline-tags">
                    {["Computer Science", "AI & ML", "Software Development"].map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">MY RECENT WORK</p>
            <h2 className="section-heading">
              Featured <span className="gradient-text inline-gradient">Projects</span>
            </h2>
            <p className="section-description">
              A selection of projects where I explore full-stack
              development, artificial intelligence, and cybersecurity.
            </p>
          </motion.div>

          <div className="projects-grid">
            {projects.map((project, index) => {
              const ProjectIcon =
                project.title === "SoundHive"
                  ? Music2
                  : project.title === "Quizzity 2.0"
                  ? BrainCircuit
                  : ShieldCheck;

              const category =
                project.title === "SoundHive"
                  ? "AI & FULL-STACK"
                  : project.title === "Quizzity 2.0"
                  ? "FULL-STACK DEVELOPMENT"
                  : "CYBERSECURITY & ML";

              return (
                <motion.article
                  key={project.id}
                  className={`project-card ${
                    project.title === "Process Injection Attack & Detection"
                      ? "project-card-small"
                      : ""
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                >
                  <div className="project-number">
                    {String(index + 1).padStart(2, "0")} / {category}
                  </div>

                  <div className="project-icon">
                    <ProjectIcon size={30} />
                  </div>

                  <h3>{project.title}</h3>

                  {project.subtitle && (
                    <p className="project-subtitle">{project.subtitle}</p>
                  )}

                  <p className="project-description">{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="project-highlights">
                      {project.highlights.map((highlight, i) => (
                        <span key={i}>• {highlight}</span>
                      ))}
                    </div>
                  )}

                  <div className="project-tags">
                    {(project.technologies ?? []).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  {(project.github_url || project.live_url) && (
                    <div className="project-links">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub size={17} /> GitHub{" "}
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Globe size={17} /> Live Demo{" "}
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CODING PROFILES */}
      <section className="section coding-section" id="coding">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">MY CODING JOURNEY</p>

            <h2 className="section-heading">
              Coding <span className="gradient-text inline-gradient">Profiles</span>
            </h2>

            <p className="section-description">
              I continuously practice problem-solving, strengthen my
              programming fundamentals, and explore new technologies.
            </p>
          </motion.div>

          <div className="coding-grid">
            <motion.a
              href="https://github.com/SatyamMaurya7"
              target="_blank"
              rel="noreferrer"
              className="coding-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="coding-card-top">
                <div className="coding-icon">
                  <FaGithub size={30} />
                </div>
                <ArrowUpRight size={21} />
              </div>

              <h3>GitHub</h3>
              <p>
                Explore my repositories, development projects,
                and hands-on work in software development and AI.
              </p>
              <span className="coding-link-text">View GitHub Profile</span>
            </motion.a>

            <motion.a
              href="https://leetcode.com/u/UserSatyamMaurya/"
              target="_blank"
              rel="noreferrer"
              className="coding-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="coding-card-top">
                <div className="coding-icon leetcode-icon">
                  <Code2 size={30} />
                </div>
                <ArrowUpRight size={21} />
              </div>

              <h3>LeetCode</h3>
              <p>
                Practice data structures and algorithms,
                improve logical thinking, and develop
                efficient coding solutions.
              </p>
              <span className="coding-link-text">View LeetCode Profile</span>
            </motion.a>

            <motion.a
              href="https://www.codechef.com/users/satyam_maurya7"
              target="_blank"
              rel="noreferrer"
              className="coding-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="coding-card-top">
                <div className="coding-icon codechef-icon">
                  <Terminal size={30} />
                </div>
                <ArrowUpRight size={21} />
              </div>

              <h3>CodeChef</h3>
              <p>
                Explore my competitive programming profile,
                practice coding challenges, and strengthen
                problem-solving skills.
              </p>
              <span className="coding-link-text">View CodeChef Profile</span>
            </motion.a>

            <motion.div
              className="coding-card coding-card-static"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="coding-card-top">
                <div className="coding-icon learning-icon">
                  <BrainCircuit size={30} />
                </div>
                <Sparkles size={21} />
              </div>

              <h3>Continuous Learning</h3>
              <p>
                Exploring full-stack development, Generative AI,
                RAG, machine learning, and emerging technologies.
              </p>
              <span className="coding-link-text">Always Learning</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">GET IN TOUCH</p>

            <h2 className="section-heading">
              Let's Build Something{" "}
              <span className="gradient-text inline-gradient">
                Great Together
              </span>
            </h2>

            <p className="section-description">
              I'm open to opportunities, collaborations, and
              interesting conversations. Feel free to reach out!
            </p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-card-content">
              <div className="contact-icon">
                <Mail size={30} />
              </div>

              <h3>Have a project or opportunity in mind?</h3>

              <p>
                Whether it's a job opportunity, a collaboration,
                or just a tech conversation, I'd love to hear from you.
              </p>

              <a
                href="mailto:mauryasatyam451@gmail.com"
                className="primary-btn contact-email-btn"
              >
                <Mail size={18} />
                Say Hello
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-decoration" aria-hidden="true">
              <div className="contact-orbit orbit-one"></div>
              <div className="contact-orbit orbit-two"></div>
              <div className="contact-glow"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content">
          <a href="#home" className="footer-logo">
            S<span>.</span>M
          </a>

          <p>
            Designed & Built by <strong>Satyam Maurya</strong>
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/SatyamMaurya7"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/satyam-maurya-643b48258/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={19} />
            </a>
          </div>

          <span className="copyright">
            © 2026 Satyam Maurya. All rights reserved.
          </span>
        </div>
      </footer>
    </main>
  );
}
