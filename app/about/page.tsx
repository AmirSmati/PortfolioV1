import { site } from "@/data/site";
import {
  Code,
  Brain,
  Server,
  HardDrive,
  Layers,
  Terminal,
  Database,
  GitBranch,
  Shield,
  Workflow,
  Wrench,
  BookOpen,
  Zap,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "About — Background",
  description: "About Amir Smati — AI Engineer, Researcher, Builder.",
};

const skillCategories = [
  {
    id: "languages",
    label: "Languages & Runtimes",
    icon: Code,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
    skills: [
      { name: "Python", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "JavaScript", level: "Expert" },
      { name: "Java", level: "Expert" },
      { name: "C/C++", level: "Intermediate" },
      { name: "SQL", level: "Advanced" },
      { name: "Bash", level: "Intermediate" },
    ],
  },
  {
    id: "ai-llm",
    label: "AI & LLM",
    icon: Brain,
    color: "text-accent-secondary",
    bgColor: "bg-accent-secondary/10",
    borderColor: "border-accent-secondary/20",
    skills: [
      { name: "LLM", level: "Advanced" },
      { name: "Agentic AI", level: "Advanced" },
      { name: "Agents", level: "Advanced" },
      { name: "Decider LLMs", level: "Advanced" },
      { name: "LangChain", level: "Advanced" },
      { name: "LangGraph", level: "Advanced" },
      { name: "PyTorch", level: "Advanced" },
      { name: "Hugging Face", level: "Advanced" },
      { name: "MCP", level: "Expert" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    icon: Server,
    color: "text-acid",
    bgColor: "bg-acid/10",
    borderColor: "border-acid/20",
    skills: [
      { name: "FastAPI", level: "Advanced" },
      { name: "Flask", level: "Intermediate" },
      { name: "Django", level: "Intermediate" },
      { name: "Node.js", level: "Advanced" },
      { name: "REST APIs", level: "Advanced" },
      { name: "API Integrations", level: "Expert" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "MySQL", level: "Advanced" },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure & Tools",
    icon: HardDrive,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
    skills: [
      { name: "Docker", level: "Advanced" },
      { name: "Kubernetes", level: "Intermediate" },
      { name: "Linux", level: "Advanced" },
      { name: "WSL", level: "Advanced" },
      { name: "Git", level: "Expert" },
      { name: "GitHub", level: "Expert" },
      { name: "Playwright", level: "Intermediate" },
      { name: "Selenium", level: "Intermediate" },
    ],
  },
  {
    id: "domain",
    label: "Domain Expertise",
    icon: Layers,
    color: "text-accent-secondary",
    bgColor: "bg-accent-secondary/10",
    borderColor: "border-accent-secondary/20",
    skills: [
      { name: "Workflow Automation", level: "Expert" },
      { name: "Troubleshooting", level: "Expert" },
      { name: "User Management", level: "Advanced" },
      { name: "Access Control", level: "Advanced" },
      { name: "Authentication", level: "Advanced" },
      { name: "Audit Trails", level: "Advanced" },
      { name: "Documentation", level: "Advanced" },
      { name: "Modular Development", level: "Advanced" },
    ],
  },
] as const;

const levelStyles = {
  Expert: "bg-accent/20 text-accent border-accent/30",
  Advanced: "bg-accent-secondary/20 text-accent-secondary border-accent-secondary/30",
  Intermediate: "bg-acid/20 text-acid border-acid/30",
} as const;

export default function AboutPage() {
  return (
    <main id="main" className="relative z-10 pt-32 pb-20 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <div className="mb-6">
            <h1 className="font-display text-3xl md:text-4xl font-medium">
              About
            </h1>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Background
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              I am an AI engineer and M.Sc. Artificial Intelligence Engineering student
              at the University of Passau, Germany. My work focuses on building intelligent
              systems, investigating complex technical problems, and working with modern
              AI infrastructure.
            </p>
            <p className="text-muted leading-relaxed">
              I am particularly interested in the engineering behind AI systems—how they
              are built, how they function, and how they can be improved—rather than
              merely how to use AI APIs.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Education
            </h2>
            <div className="space-y-6">
              <div className="border-l-2 border-accent/30 pl-6">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-medium text-text">
                    M.Sc. Artificial Intelligence Engineering
                  </h3>
                  <span className="font-mono text-xs text-faint">2026 – 2028</span>
                </div>
                <p className="text-muted font-mono text-sm">University of Passau, Germany</p>
              </div>
              <div className="border-l-2 border-accent/30 pl-6">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-medium text-text">
                    M.Sc. Studies in Data Science
                  </h3>
                  <span className="font-mono text-xs text-faint">2025 – 2026 · GPA: 2.2</span>
                </div>
                <p className="text-muted font-mono text-sm">Higher School of Computer Science</p>
              </div>
              <div className="border-l-2 border-accent/30 pl-6">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-medium text-text">
                    B.Sc. Computer Science — Software and Information Systems Engineering
                  </h3>
                  <span className="font-mono text-xs text-faint">2022 – 2025 · GPA: 1.9</span>
                </div>
                <p className="text-muted font-mono text-sm">Higher Institute of Applied Languages and Computer Science</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Experience
            </h2>
            <div className="space-y-6">
              <div className="border-l-2 border-accent/30 pl-6">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-medium text-text">
                    Software Engineering Intern / Final-Year Project
                  </h3>
                  <span className="font-mono text-xs text-faint">Jun 2024 – Aug 2025</span>
                </div>
                <p className="text-muted font-mono text-sm mb-3">BH Bank</p>
                <ul className="space-y-1 text-muted text-sm">
                  <li>• Developed an internal platform managing application access rights across the bank's information system for 1,400 applications</li>
                  <li>• Implemented user and application management, authentication, role/profile assignment, and access-request workflows</li>
                  <li>• Digitised permission management and approval processes, automated parts of the workflow, and designed a hierarchy that helped agents work faster and more efficiently</li>
                  <li>• Integrated an AI-supported assistant to help administrators, audit agents, and the security chief interact with auditing information and operational tools</li>
                </ul>
              </div>
              <div className="border-l-2 border-accent/30 pl-6">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-medium text-text">
                    Software Engineering Intern
                  </h3>
                  <span className="font-mono text-xs text-faint">Jun 2023 – Aug 2024</span>
                </div>
                <p className="text-muted font-mono text-sm mb-3">BH Bank</p>
                <ul className="space-y-1 text-muted text-sm">
                  <li>• Contributed to an internal application supporting customer complaint handling and investigation workflows for 100+ complaints</li>
                  <li>• Implemented registration, modification, status tracking, history management, and reporting functionality</li>
                  <li>• Digitised previously manual complaint handling and audit checks, and automated complaint classification to make operational information easier to access</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Technical Skills
            </h2>
            <div className="flex flex-wrap items-center gap-4 mb-6 text-xs font-mono text-faint">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent/20 border border-accent/30" />
                Expert
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-secondary/20 border border-accent-secondary/30" />
                Advanced
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-acid/20 border border-acid/30" />
                Intermediate
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <article
                    key={category.id}
                    className={`group relative rounded-xl border p-5 transition-all duration-300 hover:border-opacity-50 hover:shadow-lg hover:shadow-[var(--color-accent)]/5 ${category.bgColor} ${category.borderColor}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-2 rounded-lg ${category.bgColor} ${category.borderColor}`}>
                        <Icon className={`h-5 w-5 ${category.color}`} aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-sm font-medium text-text">
                        {category.label}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className={`font-mono text-xs px-2.5 py-1 rounded-full border transition-all duration-200 group-hover:scale-[1.02] ${levelStyles[skill.level as keyof typeof levelStyles]}`}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="font-mono text-[10px] text-faint">
                        {category.skills.length} skills
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Research Interests
            </h2>
            <ul className="space-y-2 text-muted">
              <li>• Agent memory systems</li>
              <li>• Context compaction and management</li>
              <li>• Knowledge management for AI agents</li>
              <li>• Multi-agent systems and coordination</li>
              <li>• LLM reasoning and evaluation</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Awards & Recognition
            </h2>
            <div className="space-y-3">
              <div className="border-l-2 border-acid/30 pl-6">
                <p className="text-text">
                  <span className="font-medium">ICAART 2026:</span> AudiTron research paper accepted at the International Conference on Agents and Artificial Intelligence
                </p>
                <p className="font-mono text-xs text-faint mt-1">January 2026</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Languages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded border border-line p-4">
                <p className="font-mono text-xs text-faint mb-1">English</p>
                <p className="text-text font-mono text-sm">Fluent</p>
              </div>
              <div className="rounded border border-line p-4">
                <p className="font-mono text-xs text-faint mb-1">French</p>
                <p className="text-text font-mono text-sm">Native</p>
              </div>
              <div className="rounded border border-line p-4">
                <p className="font-mono text-xs text-faint mb-1">German</p>
                <p className="text-text font-mono text-sm">Conversational</p>
              </div>
              <div className="rounded border border-line p-4">
                <p className="font-mono text-xs text-faint mb-1">Arabic</p>
                <p className="text-text font-mono text-sm">Native</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-line">
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Connect
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-xs text-faint mb-1">Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="text-text hover:text-accent transition-colors font-mono text-sm"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className="font-mono text-xs text-faint mb-1">Location</p>
                <p className="text-text font-mono text-sm">{site.location}</p>
              </div>
              <div>
                <p className="font-mono text-xs text-faint mb-1">GitHub</p>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text hover:text-accent transition-colors font-mono text-sm"
                >
                  {site.github}
                </a>
              </div>
              <div>
                <p className="font-mono text-xs text-faint mb-1">LinkedIn</p>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text hover:text-accent transition-colors font-mono text-sm"
                >
                  {site.linkedin}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}