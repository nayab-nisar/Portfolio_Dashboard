import React, { useState } from "react";
import {
  GraduationCap,
  Briefcase,
  Globe2,
  Zap,
  Wrench,
  TrendingUp,
  Mail,
  Triangle,
  BarChart3,
  Star,
  GitCommit,
  GitPullRequest,
  FolderGit2,
  Flame,
  Trophy,
  MessageCircle,
  Users,
  Lightbulb,
  Rocket,
  Webhook,
  Database,
  Sun,
  Moon,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiDotnet,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiSupabase,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiWordpress,
  SiDocker,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

/* ---------- theme ---------- */

const THEMES = {
  dark: {
    "--bg": "#020617",
    "--card-bg": "rgba(15,23,42,0.6)",
    "--border": "#1e293b",
    "--border-soft": "#334155",
    "--text-primary": "#f1f5f9",
    "--text-secondary": "#cbd5e1",
    "--text-muted": "#64748b",
    "--text-faint": "#475569",
  },
  light: {
    "--bg": "#f1f5f9",
    "--card-bg": "rgba(255,255,255,0.85)",
    "--border": "#e2e8f0",
    "--border-soft": "#cbd5e1",
    "--text-primary": "#0f172a",
    "--text-secondary": "#334155",
    "--text-muted": "#64748b",
    "--text-faint": "#94a3b8",
  },
};

/* ---------- small building blocks ---------- */

const CardTitle = ({ icon: Icon, children, color = "text-violet-400" }) => (
  <div className="flex items-center gap-2 mb-4">
    <Icon size={16} className={color} />
    <h3 className={`text-sm font-semibold tracking-wide ${color}`}>
      {children}
    </h3>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-[var(--card-bg)] border border-[var(--border)] rounded-xl p-5 ${className}`}
  >
    {children}
  </div>
);

const TechIcon = ({ label, icon: Icon, bg, fg = "text-white" }) => (
  <div className="flex flex-col items-center gap-2 w-16 shrink-0">
    <div
      className={`w-11 h-11 rounded-lg flex items-center justify-center ${fg}`}
      style={{ background: bg }}
    >
      <Icon size={22} />
    </div>
    <span className="text-[11px] text-[var(--text-muted)] text-center leading-tight">
      {label}
    </span>
  </div>
);

const TechRow = ({ color, title, desc, items }) => (
  <div className="flex gap-4 py-4 border-b border-[var(--border)] last:border-b-0">
    <div className="w-1 rounded-full shrink-0" style={{ background: color }} />
    <div className="w-44 shrink-0">
      <p className="text-sm font-semibold text-[var(--text-primary)]">{title}</p>
      <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-snug">{desc}</p>
    </div>
    <div className="flex gap-5 overflow-x-auto">
      {items.map((it) => (
        <TechIcon key={it.label} {...it} />
      ))}
    </div>
  </div>
);

/* ---------- data ---------- */

const aboutMe = [
  {
    icon: GraduationCap,
    text: "B.E. in Software Engineering from Mehran University of Engineering & Technology (MUET)",
  },
  {
    icon: GraduationCap,
    text: "Currently pursuing M.E. in Computer Networking at NED University of Engineering & Technology",
  },
  { icon: Briefcase, text: "Working as a Software Developer at Algorithm Consulting" },
  { icon: Globe2, text: "Experienced in MERN Stack, React.js, Node.js, ASP.NET Core, and WordPress" },
  {
    icon: Zap,
    text: "Passionate about building scalable, high-performance web applications and client-facing production software",
  },
  {
    icon: Wrench,
    text: "Strong interest in full stack development, APIs, backend systems, databases, modern UI development, and enterprise solutions",
  },
  {
    icon: TrendingUp,
    text: "Also experienced in SEO optimization, analytics, reporting systems, and industrial software platforms",
  },
];

const connect = [
  {
    icon: Mail,
    label: "nayabmemon2002@gmail.com",
    href: "mailto:nayabmemon2002@gmail.com",
    accent: "border-red-500/40",
  },
  {
    icon: FaLinkedin,
    label: "linkedin.com/in/nayab-nisarahmed",
    href: "https://linkedin.com/in/nayab-nisarahmed",
    accent: "border-blue-500/40",
  },
  {
    icon: FaGithub,
    label: "github.com/nayab-nisar",
    href: "https://github.com/nayab-nisar",
    accent: "border-slate-500/40",
  },
  {
    icon: Triangle,
    label: "nayab-nisarportfolio-web.vercel.app",
    href: "https://nayab-nisarportfolio-web.vercel.app",
    accent: "border-slate-500/40",
  },
];

const techStack = [
  {
    color: "#22c55e",
    title: "FRONTEND",
    desc: "Building responsive and interactive UIs",
    items: [
      { label: "React", icon: SiReact, bg: "#20232a" },
      { label: "JavaScript", icon: SiJavascript, bg: "#f0db4f", fg: "text-slate-900" },
      { label: "TypeScript", icon: SiTypescript, bg: "#3178c6" },
      { label: "HTML5", icon: SiHtml5, bg: "#e34f26" },
      { label: "CSS3", icon: SiCss, bg: "#1572b6" },
      { label: "Tailwind CSS", icon: SiTailwindcss, bg: "#0ea5e9" },
      { label: "Bootstrap", icon: SiBootstrap, bg: "#7952b3" },
    ],
  },
  {
    color: "#3b82f6",
    title: "BACKEND",
    desc: "Server-side logic and RESTful APIs",
    items: [
      { label: "Node.js", icon: SiNodedotjs, bg: "#3c873a" },
      { label: "Express.js", icon: SiExpress, bg: "#1f2937" },
      { label: "ASP.NET Core", icon: SiDotnet, bg: "#5c2d91" },
      { label: "C#", icon: TbBrandCSharp, bg: "#7c3aed" },
      { label: "REST APIs", icon: Webhook, bg: "#334155" },
    ],
  },
  {
    color: "#a855f7",
    title: "DATABASES",
    desc: "Storing and managing data efficiently",
    items: [
      { label: "MongoDB", icon: SiMongodb, bg: "#116149" },
      { label: "MySQL", icon: SiMysql, bg: "#4479a1" },
      { label: "Firebase", icon: SiFirebase, bg: "#ffca28", fg: "text-slate-900" },
      { label: "Supabase", icon: SiSupabase, bg: "#3ecf8e", fg: "text-slate-900" },
      { label: "SQL Server", icon: Database, bg: "#a51e36" },
    ],
  },
  {
    color: "#ef4444",
    title: "TOOLS & PLATFORMS",
    desc: "Development, deployment and productivity",
    items: [
      { label: "Git", icon: SiGit, bg: "#f05033" },
      { label: "GitHub", icon: SiGithub, bg: "#111827" },
      { label: "Postman", icon: SiPostman, bg: "#ff6c37" },
      { label: "Vercel", icon: SiVercel, bg: "#000000" },
      { label: "WordPress", icon: SiWordpress, bg: "#21759b" },
      { label: "Docker", icon: SiDocker, bg: "#2496ed" },
    ],
  },
];

const overallStats = [
  { icon: Star, label: "Total Stars Earned", value: "17" },
  { icon: GitCommit, label: "Total Commits", value: "420+" },
  { icon: GitPullRequest, label: "Total PRs", value: "28" },
  { icon: FolderGit2, label: "Repositories", value: "30+" },
];

const languages = [
  { name: "JavaScript", pct: 46.7, color: "#f0db4f" },
  { name: "TypeScript", pct: 20.1, color: "#3178c6" },
  { name: "C#", pct: 12.4, color: "#7c3aed" },
  { name: "HTML", pct: 8.7, color: "#e34f26" },
  { name: "CSS", pct: 6.3, color: "#2563eb" },
  { name: "Other", pct: 5.8, color: "#94a3b8" },
];

const askMeAbout = [
  "MERN Stack",
  "React.js",
  "Node.js",
  "MongoDB",
  "ASP.NET Core",
  "C#",
  "WordPress",
  "APIs",
  "Tailwind CSS",
  "SQL / MySQL",
  "Full Stack Development",
];

const leadership = [
  "IEEE MUET — Ambassador & Organizing Council Member",
  "Google Developer Student Club (GDSC) — Management Team Member",
  "Software Engineering Society (SES) — Organizing Council Member",
  "ICEEE MUET SZAB (ATS) — Ambassador",
];

/* ---------- donut chart (pure SVG, no deps) ---------- */

function LanguageDonut({ data, size = 120, thickness = 16 }) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        {data.map((d) => {
          const dash = (d.pct / 100) * circumference;
          const circle = (
            <circle
              key={d.name}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={thickness}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return circle;
        })}
      </g>
    </svg>
  );
}

/* ---------- main component ---------- */

export default function PortfolioDashboard() {
  const [isDark, setIsDark] = useState(true);
  const themeVars = isDark ? THEMES.dark : THEMES.light;

  return (
    <div
      className="min-h-screen bg-[var(--bg)] transition-colors duration-300"
      style={themeVars}
    >
      {/* Theme toggle */}
      <button
        onClick={() => setIsDark((v) => !v)}
        aria-label="Toggle theme"
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center border bg-[var(--card-bg)] border-[var(--border)] text-[var(--text-primary)] hover:opacity-80 transition"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className="w-full max-w-[1800px] mx-auto p-6 space-y-4">
        {/* Hero */}
        <Card className="relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative shrink-0">
              <div className="w-28 h-28 rounded-full p-[3px] bg-gradient-to-br from-violet-500 to-blue-400">
                <img
                  src="https://placehold.co/200x200/1e293b/94a3b8?text=Photo"
                  alt="Nayab Nisar"
                  className="w-full h-full rounded-full object-cover border-4 border-[var(--bg)]"
                />
              </div>
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[var(--bg)]" />
            </div>

            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-[var(--text-primary)]">
                Hi 👋, I'm <span className="text-violet-400">Nayab Nisar</span>
              </h1>
              <p className="mt-2 text-[var(--text-primary)] font-medium">
                🚀 Software Engineer &nbsp;|&nbsp; Full Stack Developer &nbsp;|&nbsp;
                MERN Stack Developer
              </p>
              <p className="mt-3 text-sm text-[var(--text-muted)] max-w-xl">
                I build scalable web applications, enterprise software, and
                modern digital experiences using MERN, React, Node.js,
                ASP.NET Core, and WordPress.
              </p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left column */}
          <div className="space-y-4 lg:col-span-1">
            <Card>
              <CardTitle icon={Users} color="text-violet-400">
                ABOUT ME
              </CardTitle>
              <ul className="space-y-3">
                {aboutMe.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <item.icon size={14} className="text-violet-400 mt-0.5 shrink-0" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <CardTitle icon={Mail} color="text-violet-400">
                CONNECT WITH ME
              </CardTitle>
              <div className="space-y-2">
                {connect.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 text-sm text-[var(--text-primary)] border ${c.accent} rounded-lg px-3 py-2 hover:bg-slate-500/10 transition`}
                  >
                    <c.icon size={16} />
                    <span className="truncate">{c.label}</span>
                  </a>
                ))}
              </div>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-4 lg:col-span-2">
            <Card>
              <CardTitle icon={Wrench} color="text-blue-400">
                TECH STACK
              </CardTitle>
              <div>
                {techStack.map((row) => (
                  <TechRow key={row.title} {...row} />
                ))}
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardTitle icon={BarChart3} color="text-violet-400">
                  GITHUB STATS
                </CardTitle>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-2xl font-bold text-[var(--text-primary)]">342</p>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">
                      Total Contributions
                    </p>
                    <p className="text-[10px] text-[var(--text-faint)]">All Time</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-2xl font-bold text-orange-400">
                      5 <Flame size={18} />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">
                      Current Streak
                    </p>
                    <p className="text-[10px] text-[var(--text-faint)]">Jun 28 – Jul 2</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-2xl font-bold text-amber-400">
                      30 <Trophy size={18} />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">
                      Longest Streak
                    </p>
                    <p className="text-[10px] text-[var(--text-faint)]">Apr 28 – May 21</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-semibold text-blue-400 mb-4">
                  Overall Stats
                </h3>
                <ul className="space-y-3">
                  {overallStats.map((s) => (
                    <li
                      key={s.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2 text-[var(--text-muted)]">
                        <s.icon size={14} />
                        {s.label}
                      </span>
                      <span className="text-[var(--text-primary)] font-medium">
                        {s.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <h3 className="text-sm font-semibold text-blue-400 mb-4">
                  Top Languages
                </h3>
                <div className="flex items-center gap-4">
                  <LanguageDonut data={languages} />
                  <ul className="space-y-1.5 text-xs">
                    {languages.map((l) => (
                      <li key={l.name} className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ background: l.color }}
                        />
                        <span className="text-[var(--text-secondary)] w-20 truncate">
                          {l.name}
                        </span>
                        <span className="text-[var(--text-muted)]">{l.pct}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardTitle icon={MessageCircle} color="text-blue-400">
              ASK ME ABOUT
            </CardTitle>
            <div className="flex flex-wrap gap-2">
              {askMeAbout.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-[var(--text-secondary)] border border-[var(--border-soft)] rounded-md px-2.5 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle icon={Globe2} color="text-blue-400">
              COMMUNITY & LEADERSHIP
            </CardTitle>
            <ul className="space-y-2.5">
              {leadership.map((l, i) => (
                <li key={i} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--text-faint)] shrink-0" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle icon={Lightbulb} color="text-fuchsia-400">
              WHAT I ENJOY
            </CardTitle>
            <div className="flex items-start gap-3">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                I enjoy building products that combine clean UI, strong
                backend logic, and real-world impact — whether it's a
                collaborative coding platform, a full-stack MERN application,
                an enterprise software system, or a client-focused web
                solution.
              </p>
              <Rocket
                size={40}
                className="text-fuchsia-400 shrink-0 hidden sm:block"
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}