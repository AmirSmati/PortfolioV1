"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Shield,
  Brain,
  Clock,
  Target,
  Sparkles,
  Zap,
} from "lucide-react";
import { research } from "@/data/research";

const iconMap = {
  shield: Shield,
  brain: Brain,
  clock: Clock,
  target: Target,
  sparkles: Sparkles,
  zap: Zap,
} as const;

interface HighlightCardProps {
  highlight: {
    id: string;
    title: string;
    shortDesc: string;
    description: string;
    topics: readonly string[];
    status: "Published" | "In Progress" | "Exploring";
    accentColor: "accent" | "accent-secondary" | "acid";
    icon: keyof typeof iconMap;
    metrics: readonly { label: string; value: string; icon: keyof typeof iconMap }[];
  };
  index: number;
}

const statusStyles = {
  Published: "bg-acid/20 text-acid border-acid/30",
  "In Progress": "bg-accent/20 text-accent border-accent/30",
  Exploring: "bg-accent-secondary/20 text-accent-secondary border-accent-secondary/30",
} as const;

export function HighlightCard({ highlight, index }: HighlightCardProps) {
  const c = highlight.accentColor;
  const researchItem = research.find((r) => r.id === highlight.id);
  const IconComponent = iconMap[highlight.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 + index * 0.1, duration: 0.7, ease: "easeOut" }}
      className="group relative"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
        style={{ background: `var(--color-${c})`, filter: "blur(48px)", opacity: 0.06 }}
      />

      <Link
        href={researchItem?.href ?? "#"}
        className="group relative flex h-full w-full"
      >
        <div
          className="relative flex flex-col h-full w-full rounded-2xl border bg-surface/40 backdrop-blur-sm p-6 transition-all duration-500 hover:border-[var(--color-${c})]/50 hover:shadow-[0_0_40px_rgb(var(--color-${c}-rgb))/0.08]"
          style={{ borderColor: "rgb(51 65 85 / 0.5)" }}
        >
          {/* Accent top border */}
          <div
            className="absolute top-0 left-4 right-4 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: `linear-gradient(90deg, transparent, rgb(var(--color-${c}-rgb)), transparent)` }}
          />

          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="p-3 rounded-xl transition-all duration-300"
                style={{
                  background: `rgba(var(--color-${c}-rgb), 0.1)`,
                  border: `1px solid rgba(var(--color-${c}-rgb), 0.2)`,
                }}
              >
                <IconComponent className={`h-6 w-6 text-[rgb(var(--color-${c}-rgb))]`} aria-hidden="true" />
              </motion.div>
              <div>
                <h3 className="font-display text-xl font-medium text-text group-hover:text-[var(--color-${c})] transition-colors">
                  {highlight.title}
                </h3>
                <span className={`font-mono text-xs px-2 py-1 rounded-full border ${statusStyles[highlight.status as keyof typeof statusStyles]}`}>
                  {highlight.status}
                </span>
              </div>
            </div>

            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
            >
              <ArrowRight className={`h-5 w-5 text-[rgb(var(--color-${c}-rgb))]`} aria-hidden="true" />
            </motion.div>
          </div>

          {/* Short description */}
          <p className="text-muted leading-relaxed mb-5 flex-1">{highlight.shortDesc}</p>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-5">
            {highlight.metrics.map((metric, i) => {
              const MetricIcon = iconMap[metric.icon];
              return (
                <div key={metric.label} className="rounded-xl p-4" style={{ background: "rgba(15, 23, 42, 0.5)", border: "1px solid rgba(51, 65, 85, 0.3)" }}>
                  <div className="flex items-center gap-2 mb-1">
                    <MetricIcon className={`h-3.5 w-3.5 text-[rgb(var(--color-${c}-rgb))]`} aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-faint">{metric.label}</span>
                  </div>
                  <p className="font-display text-lg font-medium text-text">{metric.value}</p>
                </div>
              );
            })}
          </div>

          {/* Topics */}
          <div className="flex flex-wrap gap-1.5 pt-4 border-t" style={{ borderColor: "rgba(51, 65, 85, 0.3)" }}>
            {highlight.topics.slice(0, 5).map((topic) => (
              <span
                key={topic}
                className="font-mono text-xs px-2.5 py-1 rounded-full transition-all duration-300 group-hover:border-[var(--color-${c})]/50"
                style={{ background: "rgba(15, 23, 42, 0.5)", border: "1px solid rgba(51, 65, 85, 0.3)", color: "rgb(148, 163, 184)" }}
              >
                {topic}
              </span>
            ))}
            {highlight.topics.length > 5 && (
              <span className="font-mono text-xs px-2.5 py-1 rounded-full text-faint" style={{ background: "rgba(15, 23, 42, 0.5)", border: "1px solid rgba(51, 65, 85, 0.3)" }}>
                +{highlight.topics.length - 5} more
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}