"use client";

import { useEffect, useState } from "react";
import { Link } from "react-scroll";

const PROFILE = {
  name: "Neha Patankar",
  initials: "NP",
  role: "Full Stack Developer (MERN & Python)",
  experience: "2+ Years Experience",
  tagline:
    "Full Stack Developer with 2+ years of experience specializing in React.js, Next.js, Node.js, Express.js, Python, PostgreSQL, MongoDB, and MySQL—building responsive, secure, and production-ready web applications.",
  email: "nehapatankar122@gmail.com",
  phone: "7909444055",
  location: "Gurugram, Haryana, India",
  github: "https://github.com/Neha-patankar",
  linkedin: "https://www.linkedin.com/in/neha-patankar-42b274296/",
};

const SKILL_GROUPS = [
  {
    category: "Frontend & Styling",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6)",
      "TypeScript",
      "Tailwind CSS",
      "Bootstrap",
      "CSS Modules",
      "SCSS",
      "HTML5",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "RESTful APIs",
      "JWT Authentication",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "MSSQL",
    ],
  },
  {
    category: "DevOps, Cloud & Tools",
    items: [
      "GitHub Actions",
      "CI/CD Pipelines",
      "Vercel",
      "Render",
      "Hostinger",
      "IIS Server",
      "GitHub",
      "Postman",
      "VS Code",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Matchbest Software Pvt. Ltd.",
    period: "February 2026 – Present",
    points: [
      "Led end-to-end development of an Association Industry-Level Project using React.js, Next.js, Node.js, Express.js, MongoDB, and MySQL.",
      "Built responsive, mobile-first UI and ensured cross-browser compatibility.",
      "Developed and integrated secure REST APIs and implemented full backend logic.",
     
    ],
    stack: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Brandsmashers Tech Pvt. Ltd.",
    period: "August 2024 – January 2026",
    points: [
      "Developed React-based frontend for multiple products, improving UI responsiveness and interactivity.",
      "Assisted in backend integration with Node.js and MongoDB for seamless data handling.",
      "Optimized web pages using SCSS, Bootstrap, HTML5, and CSS Modules to enhance user experience.",
    ],
    stack: [
      "React.js",
      "JavaScript",
      "SCSS",
      "Bootstrap",
      "HTML5",
      "CSS Modules",
      "Node.js",
      "MongoDB",
    ],
  },
];

const PROJECTS = [
  {
    title: "Vitaay.ai",
    category: "AI & SaaS Platform",
    description:
      "AI-based creator-brand matching and campaign management platform with responsive UI, employee management, attendance tracking, dashboards, data filtering, and a PostgreSQL-backed API.",
    tags: ["React.js", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    title: "Xelta.ai",
    category: "AI Media Platform",
    description:
      "AI-powered image and video generation/editing platform featuring a member panel, authentication, interactive dashboard, data filtering, and a secure PostgreSQL backend.",
    tags: ["React.js", "Next.js", "Node.js", "PostgreSQL", "Auth"],
  },
  {
    title: "TalentMax",
    category: "Job Portal",
    description:
      "Full-featured job portal for candidates and recruiters with dedicated dashboards for job applications, resume uploads, job postings, and search filters.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "VivahMahurat",
    category: "Web Application",
    description:
      "Responsive wedding planning web application featuring event details display, smooth navigation, interactive UI components, and dynamic content rendering.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "RGPV",
    meta: "2022 · 8.67 CGPA",
  },
  {
    degree: "Diploma in Computer Science Engineering",
    institution: "RGPV",
    meta: "2019 · 7.20 CGPA",
  },
];

const CERTIFICATIONS = [
  {
    title: "Full MERN Stack Development",
    issuer: "Naresh IT Institute of Technology, Hyderabad",
    period: "2022 – 2023",
  },
  {
    title: "Frontend Developer (Internship)",
    issuer: "SSS Technologies Pvt. Ltd.",
    period: "February 2024 – August 2024",
  },
];

const NAV_ITEMS = [
  "about",
  "experience",
  "skills",
  "projects",
  "education",
  "contact",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="flex cursor-pointer items-center gap-2.5"
          >
            <img
              src="/image.jpeg"
              alt={PROFILE.name}
              className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-indigo-500/40 shadow-sm transition-transform duration-300 hover:scale-105"
            />
            <span className="text-base font-semibold tracking-tight">
              {PROFILE.name}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((section) => (
              <Link
                key={section}
                to={section}
                smooth={true}
                duration={500}
                offset={-72}
                className="cursor-pointer text-sm font-medium capitalize text-slate-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
              >
                {section}
              </Link>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden dark:border-zinc-800 dark:text-zinc-300"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((section) => (
                <Link
                  key={section}
                  to={section}
                  smooth={true}
                  duration={500}
                  offset={-72}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer text-sm font-medium capitalize text-slate-700 dark:text-zinc-300"
                >
                  {section}
                </Link>
              ))}
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-block rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white"
              >
                Hire Me
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-glow">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-12 md:gap-10 md:py-12">
          <div className="md:col-span-7">
            <div className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              {PROFILE.role} · {PROFILE.experience}
            </div>

            <h1 className="animate-fade-up delay-100 text-3xl font-bold tracking-tight sm:text-5xl">
              Hi, I&apos;m{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                {PROFILE.name}
              </span>
              .
            </h1>

            <p className="animate-fade-up delay-200 mt-3.5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              {PROFILE.tagline}
            </p>

            <div className="animate-fade-up delay-300 mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-64}
                className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-500 active:scale-[0.98]"
              >
                View Projects
              </Link>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-64}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-400"
              >
                Contact Me
              </Link>
            </div>

            <div className="animate-fade-up delay-400 mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600 dark:text-zinc-400">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                LinkedIn ↗
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right-side Profile Showcase Card */}
          <div className="animate-fade-up delay-300 md:col-span-5">
            <div className="group portfolio-card animate-float relative overflow-hidden p-4">
              <div className="relative overflow-hidden rounded-xl border border-slate-200/70 dark:border-zinc-800">
                <img
                  src="/image.jpeg"
                  alt={PROFILE.name}
                  className="h-64 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 sm:h-72"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-sm font-semibold leading-tight">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-slate-200">{PROFILE.role}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md">
                    Gurugram, IN
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3 transition-colors group-hover:bg-indigo-50/70 dark:bg-zinc-900 dark:group-hover:bg-indigo-500/10">
                  <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    2+ Yrs
                  </p>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">
                    Full-Stack Experience
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 transition-colors group-hover:bg-indigo-50/70 dark:bg-zinc-900 dark:group-hover:bg-indigo-500/10">
                  <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    Full Stack
                  </p>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">
                    MERN · Python · PostgreSQL
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600 dark:border-zinc-800 dark:text-zinc-400">
                <p>
                  <span className="font-medium text-foreground">Current:</span>{" "}
                  Full Stack Developer at Matchbest Software Pvt. Ltd.
                </p>
                <p>
                  <span className="font-medium text-foreground">Education:</span>{" "}
                  B.Tech CSE (8.67 CGPA)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5">
        {/* About Section */}
        <section
          id="about"
          data-reveal
          className="reveal border-t border-slate-200/80 py-10 md:py-12 dark:border-zinc-800"
        >
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Profile Summary
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
              Designing &amp; delivering scalable, production-ready web apps.
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-zinc-400">
              I am a Full Stack Developer with 2+ years of experience building
              responsive, secure, and scalable web applications using React,
              Next.js, Node.js, Python, PostgreSQL, and MongoDB. With hands-on
              exposure to CI/CD pipelines and multi-platform cloud deployments
              (Vercel, Render, Hostinger, IIS Server), I manage projects
              independently and deliver clean solutions on schedule.
            </p>
          </div>
        </section>

        {/* Work Experience Section */}
        <section
          id="experience"
          data-reveal
          className="reveal border-t border-slate-200/80 py-10 md:py-12 dark:border-zinc-800"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Career Journey
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Work Experience
          </h2>

          <div className="mt-6 space-y-4">
            {EXPERIENCE.map((job) => (
              <div key={`${job.company}-${job.period}`} className="portfolio-card">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {job.company}
                    </p>
                  </div>
                  <span className="inline-block w-fit rounded-full bg-slate-100 px-3.5 py-1 text-xs font-medium text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          data-reveal
          className="reveal border-t border-slate-200/80 py-10 md:py-12 dark:border-zinc-800"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Capabilities
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Technical Skills
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="portfolio-card">
                <h3 className="text-base font-semibold">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          data-reveal
          className="reveal border-t border-slate-200/80 py-10 md:py-12 dark:border-zinc-800"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Selected Work
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
                Featured Projects
              </h2>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-indigo-600 transition hover:underline dark:text-indigo-400"
            >
              View GitHub Profile ↗
            </a>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <article key={project.title} className="portfolio-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-zinc-400">
                    <span>0{index + 1}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 dark:bg-zinc-800">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Certifications Section */}
        <section
          id="education"
          data-reveal
          className="reveal border-t border-slate-200/80 py-10 md:py-12 dark:border-zinc-800"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Background
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Education &amp; Certifications
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="portfolio-card space-y-5">
              <h3 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">
                Education
              </h3>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-b border-slate-200/70 pb-4 last:border-none last:pb-0 dark:border-zinc-800"
                >
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                    {edu.institution} · {edu.meta}
                  </p>
                </div>
              ))}
            </div>

            <div className="portfolio-card space-y-5">
              <h3 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">
                Certifications &amp; Training
              </h3>
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="border-b border-slate-200/70 pb-4 last:border-none last:pb-0 dark:border-zinc-800"
                >
                  <p className="font-semibold">{cert.title}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                    {cert.issuer} · {cert.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          data-reveal
          className="reveal border-t border-slate-200/80 py-10 md:py-12 dark:border-zinc-800"
        >
          <div className="portfolio-card flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Let&apos;s work together.
              </h2>
              <p className="mt-3 text-slate-600 dark:text-zinc-400">
                Based in {PROFILE.location}. Open to Full Stack / MERN Developer
                opportunities and impactful web projects.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-zinc-400">
                <span>Email: {PROFILE.email}</span>
                <span>Phone: +91 {PROFILE.phone}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
              >
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                {copied ? "Copied!" : "Copy Email"}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 py-5 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row dark:text-zinc-400">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="cursor-pointer font-medium transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Back to top ↑
          </Link>
        </div>
      </footer>
    </div>
  );
}
