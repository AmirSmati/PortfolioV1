import { ResearchList } from "@/components/research-list";
import { HighlightCard } from "@/components/research-highlight-card";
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
    id: "auditron",
    title: "AudiTron: Secure AI Auditing",
    shortDesc: "Privilege-gated data actions with MCP/MCO layers. LLM isolated from execution.",
    description: "Research on a secure AI-orchestrated auditing architecture implementing privilege-gated data actions and function-scoped control. Layers MCP and MCO over an LLM for natural auditor–AI interaction with strict privilege verification. Evaluation: 3-7× audit time reduction (45-70min → 10-15min), 95-100% accuracy across complexity. ICAART 2026 accepted.",
    topics: ["Access Auditing", "MCP/MCO", "RBAC/ABAC", "ICAART 2026"] as string[],
    status: "Published" as const,
    accentColor: "acid" as const,
    icon: "shield",
    metrics: [
      { label: "Time Reduction", value: "3–7×", icon: "clock" },
      { label: "Accuracy", value: "95–100%", icon: "target" },
    ],
  },
  {
    id: "ocuilra",
    title: "Ocuilra: Decider LLMs & LLMLingua Pipeline",
    shortDesc: "Type-aware context compaction: chunking → classification → routing → compression.",
    description: "A practical introduction to Strands Decider (decision models for structured choices) and LLMLingua (prompt compression via token-importance estimation). Proposes a type-aware context compaction pipeline: generative LLM semantic chunking → Strands Decider classification into 5 knowledge types (Constraint, Procedural, Belief, Preference, Episodic) → type-aware preservation → LLMLingua compression → prompt reconstruction. Includes evaluation framework for segmentation quality, classification accuracy, constraint preservation, and downstream task performance.",
    topics: ["Strands Decider", "LLMLingua", "Context Compaction", "Knowledge Types"] as string[],
    status: "In Progress" as const,
    accentColor: "accent-secondary" as const,
    icon: "brain",
    metrics: [
      { label: "Knowledge Types", value: "5", icon: "sparkles" },
      { label: "Pipeline Stages", value: "4", icon: "zap" },
    ],
  },
] as const;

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
          {/* Award note */}
          <div className="rounded-lg border border-acid/30 bg-acid/5 p-4 mb-8 flex items-center gap-3">
            <Award className="h-5 w-5 text-acid" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs text-acid font-medium">ICAART 2026</p>
              <p className="text-sm text-text">AudiTron: Secure AI-Orchestrated Auditing with Privilege-Gated Data Actions — accepted at the 18th International Conference on Agents and Artificial Intelligence</p>
            </div>
          </div>
          {/* Highlights */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-medium text-text flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                Research Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {researchHighlights.map((highlight, index) => (
                <HighlightCard key={highlight.id} highlight={highlight} index={index} />
              ))}
            </div>
          </div>
        </div>
        <ResearchList />
      </div>
    </main>
  );
}