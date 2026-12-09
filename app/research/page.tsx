import { ResearchList } from "@/components/research-list";
import { research } from "@/data/research";
import {
  Brain,
  BookOpen,
  Award,
  Lightbulb,
} from "lucide-react";

export const metadata = {
  title: "Research — Investigations",
  description: "Research and investigations by Amir Smati.",
};

const researchStats = [
  { label: "Research Areas", value: research.length, icon: BookOpen, color: "text-accent" },
  { label: "Published Papers", value: research.filter((r: any) => r.topics.includes("ICAART 2026")).length, icon: Award, color: "text-acid" },
  { label: "AI/ML Focus", value: research.filter((r: any) => r.topics.some((t: string) => ["Strands Decider", "LLMLingua", "Decider LLMs", "Agent Memory"].includes(t))).length, icon: Brain, color: "text-accent-secondary" },
] as const;

const researchHighlights = [
  {
    title: "AudiTron: Secure AI Auditing",
    description: "Privilege-gated data actions with MCP/MCO layers. LLM isolated from execution. 3-7× audit time reduction (45-70min → 10-15min). 95-100% accuracy across complexity. ICAART 2026 accepted.",
    topics: ["Access Auditing", "MCP/MCO", "RBAC/ABAC", "ICAART 2026"],
    status: "Published",
  },
  {
    title: "Ocuilra: Decider LLMs & LLMLingua Pipeline",
    description: "Type-aware context compaction: generative LLM chunking → Strands Decider classification (5 knowledge types) → type-aware routing → LLMLingua compression. Constraints preserved verbatim. Evaluation framework for segmentation, classification, preservation metrics.",
    topics: ["Strands Decider", "LLMLingua", "Context Compaction", "Knowledge Types"],
    status: "In Progress",
  },
] as const;

const statusStyles = {
  Published: "bg-acid/20 text-acid border-acid/30",
  "In Progress": "bg-accent/20 text-accent border-accent/30",
  Exploring: "bg-accent-secondary/20 text-accent-secondary border-accent-secondary/30",
} as const;

export default function ResearchPage() {
  return (
    <main id="main" className="relative z-10 pt-32 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <div className="mb-6">
            <h1 className="font-display text-3xl md:text-4xl font-medium">
              Research & Investigations
            </h1>
          </div>
          <p className="text-muted max-w-2xl mb-8">
            Explorations in secure AI auditing and context compaction for trustworthy, efficient AI systems.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            {researchStats.map((stat) => {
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
              <Lightbulb className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
              Research Highlights
            </h2>
            <div className="space-y-4">
              {researchHighlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-lg border border-line bg-surface/50 p-5 hover:border-accent/30 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-display text-lg font-medium text-text">{highlight.title}</h3>
                        <span
                          className={`font-mono text-xs px-2 py-1 rounded-full border ${statusStyles[highlight.status as keyof typeof statusStyles]}`}
                        >
                          {highlight.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted mb-3">{highlight.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {highlight.topics.map((topic) => (
                          <span
                            key={topic}
                            className="font-mono text-xs px-2 py-1 rounded bg-accent-secondary/10 border border-accent-secondary/20 text-accent-secondary"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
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
              <p className="text-sm text-text">AudiTron: Secure AI-Orchestrated Auditing with Privilege-Gated Data Actions — accepted at the 18th International Conference on Agents and Artificial Intelligence</p>
            </div>
          </div>
        </div>
        <ResearchList />
      </div>
    </main>
  );
}