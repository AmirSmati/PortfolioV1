"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { site } from "@/data/site";
import { Code2, Brain, Zap, ArrowRight, Sparkles, Terminal, GitBranch } from "lucide-react";

interface FloatingShapeProps {
  index: number;
  delay: number;
}

function FloatingShape({ index, delay }: FloatingShapeProps) {
  const sizes = [120, 80, 200, 60, 160, 100, 140];
  const positions = [
    { top: "5%", left: "3%" },
    { top: "15%", right: "5%" },
    { bottom: "20%", left: "8%" },
    { bottom: "10%", right: "12%" },
    { top: "40%", left: "2%" },
    { top: "60%", right: "8%" },
    { bottom: "30%", right: "20%" },
  ];
  const colors = [
    "bg-accent/3",
    "bg-accent-secondary/3",
    "bg-acid/3",
    "bg-accent/2",
    "bg-accent-secondary/2",
    "bg-acid/2",
    "bg-accent/4",
  ];
  const blurs = ["blur-xl", "blur-2xl", "blur-xl", "blur-3xl", "blur-2xl", "blur-xl", "blur-xl"];

  const size = sizes[index % sizes.length];
  const pos = positions[index % positions.length];
  const color = colors[index % colors.length];
  const blur = blurs[index % blurs.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay, duration: 1.2, ease: "easeOut" }}
      className={`absolute rounded-full ${color} ${blur} transition-all duration-500`}
      style={{
        width: size,
        height: size,
        ...pos,
      }}
    />
  );
}

function MouseFollower() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 -z-10 pointer-events-none">
      <motion.div
        animate={{
          x: mousePos.x - 200,
          y: mousePos.y - 200,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
        className="absolute w-96 h-96 bg-gradient-to-br from-accent/5 via-transparent to-accent-secondary/5 rounded-full blur-3xl"
      />
    </div>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-faint font-mono text-xs"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="flex items-center gap-1">
        <span>Scroll</span>
        <motion.div
          className="w-px h-4 bg-line"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </span>
      <motion.div
        className="w-6 h-10 border border-line/50 rounded-full flex justify-center pt-1.5"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
      </motion.div>
    </motion.div>
  );
}

function StatPill({ icon: Icon, label, value, delay }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className="group relative px-5 py-4 rounded-xl bg-surface/50 border border-line/50 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all min-w-[140px]"
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 group-hover:bg-accent/20 transition-colors">
          <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
        </div>
        <span className="font-mono text-xs text-faint">{label}</span>
      </div>
      <p className="font-display text-lg font-medium text-text">{value}</p>
    </motion.div>
  );
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      {/* Base background */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface/30 via-ink to-ink z-0" />

      {/* Animated floating shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <MouseFollower />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <FloatingShape key={i} index={i} delay={i * 0.15} />
        ))}
      </div>

      {/* Column rule grid overlay */}
      <div className="absolute inset-0 -z-10 opacity-30 column-rules" aria-hidden="true" />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.7, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs">
            <motion.span
              animate={{ rotate: [0, 180, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
            AI Engineer · Researcher · Builder
          </span>
        </motion.div>

        {/* Main headline with staggered animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="space-y-5 mb-6"
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[1.05] tracking-tight">
            Engineering systems
            <br />
            <span className="gradient-text relative">
              that think, learn,
            </span>
            <br />
            <span className="text-outline relative">
              and act.
            </span>
          </h1>
        </motion.div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl space-y-4"
        >
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-xl">
            I am an AI engineer and M.Sc. Artificial Intelligence Engineering student
            at the University of Passau, building intelligent systems, investigating
            complex technical problems, and working with modern AI infrastructure.
          </p>
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-xl border-l-2 border-accent/30 pl-4">
            My work spans agent orchestration, multi-agent simulations, context
            engineering, and LLM infrastructure—focusing on the engineering behind
            AI systems, not merely how to use AI APIs.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-4 pt-4"
        >
          <Link
            href="/work"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-mono text-sm text-white hover:bg-accent/90 hover:shadow-[0_0_30px_rgb(59,130,246,0.3)] transition-all duration-300"
          >
            <span>View Projects</span>
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </motion.div>
          </Link>
          <Link
            href="/research"
            className="group inline-flex items-center gap-2 rounded-xl border border-line px-7 py-3.5 font-mono text-sm text-text hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Explore Research</span>
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl border border-line px-7 py-3.5 font-mono text-sm text-text hover:border-acid hover:text-acid hover:bg-acid/5 transition-all duration-300 hidden md:inline-flex"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>Get in Touch</span>
          </Link>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
          className="mt-16 pt-12 border-t border-line flex flex-wrap items-center gap-4"
        >
          <StatPill icon={Code2} label="Projects" value="7" delay={0.75} />
          <StatPill icon={Brain} label="Research" value="2" delay={0.8} />
          <StatPill icon={GitBranch} label="Open Source" value="5" delay={0.85} />
          <StatPill icon={Zap} label="Years Exp." value="4+" delay={0.9} />
        </motion.div>

        {/* Focus Cards - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: "easeOut" }}
          className="mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Code2,
                label: "CURRENT FOCUS",
                text: "Agent harnesses, context-management research, and multi-agent systems.",
                color: "accent",
                bgColor: "bg-accent/10",
                borderColor: "border-accent/20",
                hoverBorder: "hover:border-accent/40",
                iconBg: "bg-accent/10",
                iconHoverBg: "bg-accent/20",
              },
              {
                icon: Brain,
                label: "TECHNICAL DOMAIN",
                text: "AI Engineering · Machine Learning · LLM Infrastructure",
                color: "accent-secondary",
                bgColor: "bg-accent-secondary/10",
                borderColor: "border-accent-secondary/20",
                hoverBorder: "hover:border-accent-secondary/40",
                iconBg: "bg-accent-secondary/10",
                iconHoverBg: "bg-accent-secondary/20",
              },
              {
                icon: Zap,
                label: "STATUS",
                text: site.availability,
                color: "acid",
                bgColor: "bg-acid/10",
                borderColor: "border-acid/20",
                hoverBorder: "hover:border-acid/40",
                iconBg: "bg-acid/10",
                iconHoverBg: "bg-acid/20",
              },
            ].map((card, i) => (
              <motion.article
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                className={`group relative p-6 rounded-2xl ${card.bgColor} border ${card.borderColor} ${card.hoverBorder} hover:shadow-[0_0_40px_rgb(59,130,246,0.08)] transition-all duration-500`}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-[var(--color-accent)]/5 group-hover:to-transparent transition-all duration-500" />
                <div className="relative flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`p-3 rounded-xl ${card.iconBg} border ${card.borderColor} group-hover:border-transparent group-hover:${card.iconHoverBg} transition-all duration-300`}
                  >
                    <card.icon className={`h-6 w-6 text-${card.color}`} aria-hidden="true" />
                  </motion.div>
                  <h3 className="font-mono text-xs text-faint tracking-wider">{card.label}</h3>
                </div>
                <p className="font-display text-sm text-text relative z-10">{card.text}</p>
                <motion.div
                  className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <ArrowRight className={`h-5 w-5 text-${card.color}`} aria-hidden="true" />
                </motion.div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <ScrollIndicator />
      </div>
    </section>
  );
}