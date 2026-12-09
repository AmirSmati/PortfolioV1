import { ProjectsList } from "@/components/projects-list";
import { projects } from "@/data/projects";
import {
  Code2,
  Brain,
  Zap,
  Award,
  Shield,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "Work — Projects",
  description: "Engineering case studies and projects by Amir Smati.",
};

const stats = [
  { label: "Projects", value: projects.length, icon: Code2, color: "text-accent" },
  { label: "AI/ML Focus", value: projects.filter(p => p.tags.some(t => ["Python", "MCP", "Strands Decider", "Agentic AI"].includes(t))).length, icon: Brain, color: "text-accent-secondary" },
  { label: "Security & Compliance", value: projects.filter((p: any) => p.tags.some((t: string) => ["RBAC", "ABAC", "MCP", "MCO", "Access Control"].includes(t))).length, icon: Shield, color: "text-acid" },
  { label: "Architecture Patterns", value: projects.filter((p: any) => p.tags.some((t: string) => ["Graph Executor", "Multi-Agent", "Microservices", "MCP"].includes(t))).length, icon: Layers, color: "text-accent" },
] as const;

const highlights = [
  {
    title: "AI Agent Orchestration (AIden)",
    description: "Modular local-first agent runtime with graph-based execution, pluggable decision providers (Laya, Strands Decider), and MCP-ready architecture. Built from scratch in Python with Ollama and Pydantic.",
    tags: ["Python", "Ollama", "Pydantic", "Graph Executor", "MCP"],
  },
  {
    title: "Secure AI Auditing (AudiTron)",
    description: "Privilege-gated data actions with MCP/MCO layers, RBAC/ABAC enforcement. LLM isolated from execution authority. 3-7× audit time reduction (45-70min → 10-15min). ICAART 2026 accepted.",
    tags: ["Python", "MCP", "MCO", "RBAC/ABAC", "ICAART 2026"],
  },
  {
    title: "Multi-Agent Simulation (Firewatch Swarm)",
    description: "2D fire-response drone fleet with Strands Decider 2B for dispatch policy selection and en-route rerouting decisions. Includes regression tests and Amazon Bedrock briefing prototype.",
    tags: ["Python", "Pygame", "Strands Decider", "Amazon Bedrock", "Multi-Agent"],
  },
  {
    title: "LLM Infrastructure (DalandAI & AirLLM)",
    description: "Production LLM serving platform with Docker containerization, multi-model management, and advanced routing. Plus inference optimization for consumer GPU hardware via AirLLM.",
    tags: ["Python", "Docker", "AirLLM", "Quantization", "LLM Serving"],
  },
  {
    title: "Enterprise Access Platform (PFE_Final)",
    description: "BH Bank internal platform managing access rights across 1,400 applications. User/application management, authentication, role/profile assignment, access-request workflows, AI-assisted auditing. Private repo.",
    tags: ["TypeScript", "PostgreSQL", "PL/pgSQL", "RBAC", "Enterprise", "Private"],
  },
] as const;

export default function WorkPage() {
  return (
    <main id="main" className="relative z-10 pt-32 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <div className="mb-6">
            <h1 className="font-display text-3xl md:text-4xl font-medium">
              Engineering Case Studies
            </h1>
          </div>
          <p className="text-muted max-w-2xl mb-8">
            Selected projects spanning agent orchestration, secure AI auditing, multi-agent simulations,
            and LLM infrastructure. Each case study includes architecture diagrams, implementation details,
            and lessons learned.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-accent/30"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-accent/10 border border-accent/20`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-faint">{stat.label}</span>
                  </div>
                  <div className="font-display text-3xl font-medium text-text">{stat.value}</div>
                </div>
              );
            })}
          </div>

          {/* Highlights */}
          <div className="mb-10">
            <h2 className="font-display text-xl font-medium text-text mb-4 flex items-center gap-2">
              <Zap className="h-5 w-5 text-accent" aria-hidden="true" />
              Featured Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-lg border border-line bg-surface/50 p-5 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all"
                >
                  <h3 className="font-display text-lg font-medium text-text mb-2">{highlight.title}</h3>
                  <p className="text-sm text-muted mb-3">{highlight.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {highlight.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2 py-1 rounded bg-accent/10 border border-accent/20 text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Award note */}
          <div className="rounded-lg border border-acid/30 bg-acid/5 p-4 mb-8 flex items-center gap-3">
            <Award className="h-5 w-5 text-acid" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs text-acid font-medium">ICAART 2026</p>
              <p className="text-sm text-text">AudiTron research paper accepted at the 18th International Conference on Agents and Artificial Intelligence</p>
            </div>
          </div>
        </div>
        <ProjectsList />
      </div>
    </main>
  );
}