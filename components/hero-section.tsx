"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { site } from "@/data/site";
import { Code2, Brain, Zap, ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      {/* Subtle background gradient with radial accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface/50 via-ink to-ink z-0" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl" aria-hidden="true" />

      <div className="mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs"
          >
            <Zap className="h-3 w-3" aria-hidden="true" />
            AI Engineer · Researcher · Builder
          </motion.span>

          <div className="space-y-6">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-tight">
              Engineering systems that
              <br />
              <span className="gradient-text">
                think, learn,
              </span>
              <br />
              and act.
            </h1>
          </div>

          <div className="max-w-2xl space-y-6">
            <p className="text-lg text-muted leading-relaxed">
              I am an AI engineer and M.Sc. Artificial Intelligence Engineering student
              at the University of Passau, building intelligent systems, investigating
              complex technical problems, and working with modern AI infrastructure.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              My work spans agent orchestration, multi-agent simulations, context
              engineering, and LLM infrastructure—focusing on the engineering behind
              AI systems, not merely how to use AI APIs.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-6">
            <Link
              href="/work"
              className="group relative inline-flex items-center gap-2 rounded bg-accent px-6 py-3 font-mono text-sm text-white hover:bg-accent/90 transition-colors"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 rounded border border-line px-6 py-3 font-mono text-sm text-text hover:border-accent hover:text-accent transition-colors"
            >
              <span>Explore Research</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded border border-line px-6 py-3 font-mono text-sm text-text hover:border-accent hover:text-accent transition-colors"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-24 pt-12 border-t border-line"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative p-5 rounded-xl bg-surface/50 border border-line/50 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 group-hover:bg-accent/20 transition-colors">
                  <Code2 className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-mono text-xs text-faint">CURRENT FOCUS</h3>
              </div>
              <p className="font-display text-sm text-text">
                Agent harnesses, context-management research, and multi-agent systems.
              </p>
            </div>
            <div className="group relative p-5 rounded-xl bg-surface/50 border border-line/50 hover:border-accent-secondary/30 hover:shadow-lg hover:shadow-accent-secondary/5 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-accent-secondary/10 border border-accent-secondary/20 group-hover:bg-accent-secondary/20 transition-colors">
                  <Brain className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                </div>
                <h3 className="font-mono text-xs text-faint">TECHNICAL DOMAIN</h3>
              </div>
              <p className="font-display text-sm text-text">
                AI Engineering · Machine Learning · LLM Infrastructure
              </p>
            </div>
            <div className="group relative p-5 rounded-xl bg-surface/50 border border-line/50 hover:border-acid/30 hover:shadow-lg hover:shadow-acid/5 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-acid/10 border border-acid/20 group-hover:bg-acid/20 transition-colors">
                  <Zap className="h-5 w-5 text-acid" aria-hidden="true" />
                </div>
                <h3 className="font-mono text-xs text-faint">STATUS</h3>
              </div>
              <p className="font-display text-sm text-acid">
                {site.availability}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}