"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/data/site";
import Link from "next/link";
import { Mail, MapPin, GitBranch, Link2, Sparkles, ArrowRight, Terminal, Send, ExternalLink, Lightbulb } from "lucide-react";

interface FloatingShapeProps {
  index: number;
  delay: number;
}

function FloatingShape({ index, delay }: FloatingShapeProps) {
  const sizes = [100, 70, 180, 50, 140, 90, 120, 60];
  const positions = [
    { top: "3%", left: "2%" },
    { top: "12%", right: "4%" },
    { bottom: "15%", left: "5%" },
    { bottom: "8%", right: "10%" },
    { top: "35%", left: "1%" },
    { top: "55%", right: "6%" },
    { bottom: "25%", right: "15%" },
    { top: "70%", left: "10%" },
  ];
  const colors = [
    "bg-accent/2",
    "bg-accent-secondary/2",
    "bg-acid/2",
    "bg-accent/3",
    "bg-accent-secondary/3",
    "bg-acid/3",
    "bg-accent/4",
    "bg-accent-secondary/4",
  ];
  const blurs = ["blur-xl", "blur-2xl", "blur-xl", "blur-3xl", "blur-2xl", "blur-xl", "blur-xl", "blur-xl"];

  const size = sizes[index % sizes.length];
  const pos = positions[index % positions.length];
  const color = colors[index % colors.length];
  const blur = blurs[index % blurs.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay, duration: 1.5, ease: "easeOut" }}
      className={`absolute rounded-full ${color} ${blur} transition-all duration-700`}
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
          x: mousePos.x - 150,
          y: mousePos.y - 150,
        }}
        transition={{ type: "spring", stiffness: 40, damping: 25 }}
        className="absolute w-96 h-96 bg-gradient-to-br from-accent/3 via-transparent to-accent-secondary/3 rounded-full blur-3xl"
      />
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  primary,
  secondary,
  href,
  color,
  bgColor,
  borderColor,
  hoverBorder,
  iconBg,
  iconHoverBg,
  delay,
  external = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  primary: string;
  secondary?: string;
  href: string;
  color: string;
  bgColor: string;
  borderColor: string;
  hoverBorder: string;
  iconBg: string;
  iconHoverBg: string;
  delay: number;
  external?: boolean;
}) {
  const isMailto = href.startsWith("mailto:") || href.startsWith("tel:");
  const cardClassName = `group relative p-6 rounded-2xl ${bgColor} border ${borderColor} ${hoverBorder} hover:shadow-[0_0_40px_rgba(59,130,246,0.08)] transition-all duration-500 cursor-pointer`;
  const iconWrapperClassName = `p-3.5 rounded-xl ${iconBg} border ${borderColor} group-hover:border-transparent group-hover:${iconHoverBg} transition-all duration-300`;

  const cardContent = (
    <>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-[var(--color-accent)]/3 group-hover:to-transparent transition-all duration-500" />
      <div className="relative flex items-start gap-4">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 8 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={iconWrapperClassName}
        >
          <Icon className={`h-6 w-6 text-${color}`} aria-hidden="true" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-faint tracking-wider uppercase">{label}</span>
            <motion.div
              className="absolute right-6 top-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2"
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              <ArrowRight className={`h-5 w-5 text-${color}`} aria-hidden="true" />
            </motion.div>
          </div>
          <p className="font-display text-lg font-medium text-text truncate">{primary}</p>
          {secondary && (
            <p className="font-mono text-sm text-muted truncate mt-1">{secondary}</p>
          )}
        </div>
      </div>
      <div className="absolute bottom-4 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </>
  );

  const animationProps = {
    initial: { opacity: 0, y: 30, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay, duration: 0.7, ease: "easeOut" as const },
  };

  if (isMailto) {
    return (
      <motion.a
        {...animationProps}
        href={href}
        className={cardClassName}
      >
        {cardContent}
      </motion.a>
    );
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(href, external ? "_blank" : "_self");
  };

  return (
    <motion.article
      {...animationProps}
      className={cardClassName}
      onClick={handleClick}
    >
      {cardContent}
    </motion.article>
  );
}

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      primary: site.email,
      secondary: "Primary contact",
      href: `mailto:${site.email}`,
      color: "accent",
      bgColor: "bg-accent/5",
      borderColor: "border-accent/15",
      hoverBorder: "hover:border-accent/40",
      iconBg: "bg-accent/10",
      iconHoverBg: "bg-accent/20",
      delay: 0.3,
    },
    {
      icon: Mail,
      label: "University",
      primary: site.universityEmail,
      secondary: "Academic contact",
      href: `mailto:${site.universityEmail}`,
      color: "accent-secondary",
      bgColor: "bg-accent-secondary/5",
      borderColor: "border-accent-secondary/15",
      hoverBorder: "hover:border-accent-secondary/40",
      iconBg: "bg-accent-secondary/10",
      iconHoverBg: "bg-accent-secondary/20",
      delay: 0.35,
    },
    {
      icon: MapPin,
      label: "Location",
      primary: site.location,
      secondary: "Based in Munich",
      href: `https://www.google.com/maps/search/${encodeURIComponent(site.location)}`,
      color: "acid",
      bgColor: "bg-acid/5",
      borderColor: "border-acid/15",
      hoverBorder: "hover:border-acid/40",
      iconBg: "bg-acid/10",
      iconHoverBg: "bg-acid/20",
      delay: 0.4,
      external: true,
    },
    {
      icon: GitBranch,
      label: "GitHub",
      primary: "AmirSmati",
      secondary: "github.com/AmirSmati",
      href: site.github,
      color: "text",
      bgColor: "bg-surface/50",
      borderColor: "border-line/50",
      hoverBorder: "hover:border-accent/40",
      iconBg: "bg-accent/10",
      iconHoverBg: "bg-accent/20",
      delay: 0.45,
      external: true,
    },
    {
      icon: Link2,
      label: "LinkedIn",
      primary: "Amir Smati",
      secondary: "linkedin.com/in/amir-smati",
      href: site.linkedin,
      color: "accent",
      bgColor: "bg-accent/5",
      borderColor: "border-accent/15",
      hoverBorder: "hover:border-accent/40",
      iconBg: "bg-accent/10",
      iconHoverBg: "bg-accent/20",
      delay: 0.5,
      external: true,
    },
  ];

  return (
    <main id="main" className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      {/* Base background */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface/30 via-ink to-ink z-0" />

      {/* Animated floating shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <MouseFollower />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <FloatingShape key={i} index={i} delay={i * 0.2} />
        ))}
      </div>

      {/* Column rule grid overlay */}
      <div className="absolute inset-0 -z-10 opacity-30 column-rules" aria-hidden="true" />

      <div className="mx-auto max-w-4xl relative z-10">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.7, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Get in Touch
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="space-y-5 mb-10"
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight">
            Let&apos;s build
            <br />
            <span className="gradient-text relative">
              something remarkable
            </span>
            <br />
            <span className="text-outline relative">
              together.
            </span>
          </h1>
        </motion.div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl space-y-4"
        >
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-xl">
            I&apos;m open to research collaborations, internships, and opportunities to
            work on advanced AI engineering projects.
          </p>
          <br />
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-xl border-l-2 border-accent/30 pl-4">
            Whether it&apos;s agent orchestration, secure AI auditing, multi-agent systems,
            or LLM infrastructure — let&apos;s discuss how we can collaborate.
          </p>
        </motion.div>
        <br />
        <br />

        {/* Contact Methods Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {contactMethods.map((method, i) => (
            <ContactCard key={method.label} {...method} delay={method.delay + i * 0.05} />
          ))}
        </motion.div>

        {/* Availability Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="mt-16 pt-12 border-t border-line"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="p-3 rounded-xl bg-acid/10 border border-acid/20"
              >
                <Sparkles className="h-6 w-6 text-acid" aria-hidden="true" />
              </motion.div>
              <div>
                <p className="font-mono text-xs text-faint tracking-wider uppercase mb-1">Current Status</p>
                <p className="font-display text-xl font-medium text-acid">{site.availability}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-mono text-sm hover:bg-accent/90 hover:shadow-[0_0_30px_rgb(59,130,246,0.3)] transition-all duration-300"
              >
                <Send className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Start a Conversation</span>
                <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-line text-text font-mono text-sm hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
              >
                <GitBranch className="h-4.5 w-4.5" aria-hidden="true" />
                <span>View Code</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer note */}

      </div>
    </main>
  );
}