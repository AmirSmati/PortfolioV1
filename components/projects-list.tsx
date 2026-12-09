import Link from "next/link";
import { projects } from "@/data/projects";

export function ProjectsList() {
  return (
    <div className="space-y-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <Link
      href={project.href}
      className="group block rounded-lg border border-line p-6 hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/5 bg-surface/50 backdrop-blur-sm"
    >
      <div className="flex flex-col">
        <div className="mb-3">
          <h3 className="font-display text-2xl font-medium text-text group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-sm text-muted mt-1">{project.subtitle}</p>
        </div>
        <p className="text-sm text-muted leading-relaxed mb-5">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-full bg-surface border border-line text-muted group-hover:border-accent/50 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}