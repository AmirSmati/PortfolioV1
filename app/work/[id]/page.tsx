import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { projectDetails } from "@/data/projects";
import { notFound } from "next/navigation";
import { MermaidDiagrams } from "@/components/mermaid-diagram";
import { Code2, AlertTriangle, Lightbulb, Wrench, Target, ArrowRight, Sparkles } from "lucide-react";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projectDetails[id as keyof typeof projectDetails];

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Project`,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projectDetails[id as keyof typeof projectDetails];

  if (!project) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main id="main" className="relative z-10 pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="font-mono text-xs text-faint">Project</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-text mb-2">
              {project.title}
            </h1>
            <p className="font-mono text-sm text-muted mb-6">{project.subtitle}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies.map((tech: string) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2 py-1 rounded bg-surface text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Enhanced Content Sections */}
            <section className="space-y-10">
              {/* Overview */}
              <article className="relative">
                <div className="absolute left-0 top-1 w-px h-8 bg-accent" aria-hidden="true" />
                <div className="pl-6 space-y-4">
                  <h2 className="font-display text-xl font-medium text-text flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
                    Overview
                  </h2>
                  <p className="text-muted leading-relaxed text-lg max-w-3xl">
                    {project.overview}
                  </p>
                </div>
              </article>

              {/* Problem */}
              {project.problem && (
                <article className="relative rounded-xl border border-accent/20 bg-accent/5 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-accent" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-lg font-medium text-text mb-2 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                        Problem Statement
                      </h2>
                      <p className="text-muted leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                  </div>
                </article>
              )}

              {/* Architecture as interactive cards */}
              {project.architecture && project.architecture.length > 0 && (
                <article>
                  <h2 className="font-display text-xl font-medium text-text mb-6 flex items-center gap-2">
                    <Target className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                    Architecture
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.architecture.map((item, index) => (
                      <div
                        key={index}
                        className="group relative rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent-secondary/10 border border-accent-secondary/20 flex items-center justify-center group-hover:bg-accent-secondary/20 group-hover:border-accent-secondary/30 transition-colors">
                            <Code2 className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <span className="font-mono text-xs text-faint block mb-1">
                              Component {index + 1}
                            </span>
                            <p className="text-text leading-relaxed">{item}</p>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* Technical Approach */}
              {project.technicalApproach && (
                <article className="relative">
                  <div className="absolute left-0 top-1 w-px h-8 bg-accent-secondary" aria-hidden="true" />
                  <div className="pl-6 space-y-4">
                    <h2 className="font-display text-xl font-medium text-text flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                      Technical Approach
                    </h2>
                    <p className="text-muted leading-relaxed text-lg max-w-3xl">
                      {project.technicalApproach}
                    </p>
                  </div>
                </article>
              )}

              {/* Implementation as interactive cards */}
              {project.implementation && project.implementation.length > 0 && (
                <article>
                  <h2 className="font-display text-xl font-medium text-text mb-6 flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-acid" aria-hidden="true" />
                    Implementation Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.implementation.map((item, index) => (
                      <div
                        key={index}
                        className="group relative rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-acid/30 hover:shadow-lg hover:shadow-acid/5"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-acid/10 border border-acid/20 flex items-center justify-center group-hover:bg-acid/20 group-hover:border-acid/30 transition-colors">
                            <Wrench className="h-5 w-5 text-acid" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <span className="font-mono text-xs text-faint block mb-1">
                              Item {index + 1}
                            </span>
                            <p className="text-text leading-relaxed">{item}</p>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight className="h-5 w-5 text-acid" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* Challenges */}
              {project.challenges && project.challenges.length > 0 && (
                <article>
                  <h2 className="font-display text-xl font-medium text-text mb-6 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-accent" aria-hidden="true" />
                    Challenges & Solutions
                  </h2>
                  <div className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <div
                        key={index}
                        className="group relative rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/30 transition-colors">
                            <span className="font-mono text-sm text-accent">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-text leading-relaxed">{challenge}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}
            </section>
          </div>

          {project.mermaidDiagrams && (
            <MermaidDiagrams diagrams={project.mermaidDiagrams} />
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}