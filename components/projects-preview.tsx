import Link from "next/link";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

// Only show first 2 projects on home page
const featuredProjects = projects.slice(0, 2);

export function ProjectsPreview() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-ink to-surface/30">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl md:text-4xl font-medium">
              Engineering Case Studies
            </h2>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-mono text-sm text-text hover:text-accent transition-colors ml-auto"
            >
              <span>View all projects</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-muted max-w-2xl">
            Selected projects spanning agent orchestration, secure AI auditing, multi-agent simulations,
            and LLM infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <Link
      href={project.href}
      className="group block h-full rounded-xl border border-line p-6 hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/5 bg-surface/50 backdrop-blur-sm flex flex-col"
    >
      <div className="flex flex-col flex-1">
        <div className="mb-4">
          <h3 className="font-display text-2xl font-medium text-text group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-sm text-muted mt-1">{project.subtitle}</p>
        </div>
        <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 pt-4 border-t border-line/50">
          {project.tags.slice(0, 4).map((tag: string) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-full bg-surface border border-line text-muted group-hover:border-accent/50 transition-colors"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}