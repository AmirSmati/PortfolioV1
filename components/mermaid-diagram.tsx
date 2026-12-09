"use client";

import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  code: string;
  title?: string;
}

export function MermaidDiagram({ code, title }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const idRef = useRef(`mermaid-${Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    if (!containerRef.current || rendered) return;

    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      themeVariables: {
        primaryColor: "#3b82f6",
        primaryTextColor: "#e2e8f0",
        primaryBorderColor: "#3b82f6",
        lineColor: "#94a3b8",
        secondaryColor: "#161b24",
        tertiaryColor: "#1e242e",
        background: "#0a0c10",
        mainBkg: "#11151c",
        secondBkg: "#161b24",
        tertiaryBkg: "#1e242e",
        textColor: "#e2e8f0",
        border1: "#3b82f6",
        border2: "#8b5cf6",
        arrowheadColor: "#94a3b8",
        fontFamily: "var(--font-mono)",
        fontSize: "14px",
        nodeBorder: "#3b82f6",
        clusterBkg: "#161b24",
        clusterBorder: "#3b82f6",
        defaultLinkColor: "#94a3b8",
        titleColor: "#e2e8f0",
        edgeLabelBackground: "#11151c",
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        curve: "basis",
      },
      securityLevel: "loose",
    });

    const renderDiagram = async () => {
      try {
        const { svg } = await mermaid.render(idRef.current, code);
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
          setRendered(true);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to render diagram");
      }
    };

    renderDiagram();
  }, [code, rendered]);

  if (error) {
    return (
      <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 font-mono text-xs text-red-400">
        <p>Mermaid render error:</p>
        <pre className="mt-2 whitespace-pre-wrap">{error}</pre>
        <details className="mt-2">
          <summary className="cursor-pointer">View code</summary>
          <pre className="mt-2 whitespace-pre-wrap text-xs">{code}</pre>
        </details>
      </div>
    );
  }

  return (
    <div className="mermaid-diagram my-8">
      {title && (
        <h3 className="font-mono text-xs text-faint mb-3">{title}</h3>
      )}
      <div
        ref={containerRef}
        className="rounded-lg border border-line bg-surface/50 p-4 overflow-x-auto"
        style={{ minHeight: "200px" }}
      />
    </div>
  );
}

interface MermaidDiagramsProps {
  diagrams: ReadonlyArray<{ title: string; code: string }>;
}

export function MermaidDiagrams({ diagrams }: MermaidDiagramsProps) {
  if (!diagrams || diagrams.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-medium text-text mb-6">
        Diagrams & Visualizations
      </h2>
      <div className="space-y-8">
        {diagrams.map((diagram, index) => (
          <MermaidDiagram key={index} code={diagram.code} title={diagram.title} />
        ))}
      </div>
    </section>
  );
}