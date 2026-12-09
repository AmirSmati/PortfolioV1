import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { researchDetails } from "@/data/research";
import { notFound } from "next/navigation";
import { MermaidDiagrams } from "@/components/mermaid-diagram";
import { ChartsRenderer } from "@/components/charts-renderer";
import { Brain, ArrowRight, Sparkles, Target } from "lucide-react";

interface ResearchPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ResearchPageProps) {
  const { id } = await params;
  const research = researchDetails[id as keyof typeof researchDetails];

  if (!research) {
    return {
      title: "Research Not Found",
    };
  }

  return {
    title: `${research.title} — Research`,
    description: research.overview,
  };
}

export default async function ResearchPage({ params }: ResearchPageProps) {
  const { id } = await params;
  const research = researchDetails[id as keyof typeof researchDetails];

  if (!research) {
    notFound();
  }

  // Interactive charts (have `chart` property - xychart-beta bar/line charts)
  const charts = research.mermaidDiagrams
    ?.map((d) => {
      const chart = (d as any).chart;
      return chart ? { title: d.title as string, chart } : null;
    })
    .filter((c): c is { title: string; chart: any } => c !== null) || [];

  // Mermaid diagrams only (no `chart` property - flowcharts, graphs)
  const mermaidOnly = research.mermaidDiagrams?.filter((d) => !(d as any).chart) || [];

  return (
    <>
      <SiteHeader />
      <main id="main" className="relative z-10 pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="font-mono text-xs text-faint">Research</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-text mb-2">
              {research.title}
            </h1>

            {/* Enhanced Overview Section */}
            <section className="mt-10 space-y-10">
              {/* Overview with visual accent */}
              <article className="relative">
                <div className="absolute left-0 top-1 w-px h-8 bg-accent" aria-hidden="true" />
                <div className="pl-6 space-y-4">
                  <h2 className="font-display text-xl font-medium text-text flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
                    Overview
                  </h2>
                  <p className="text-muted leading-relaxed text-lg max-w-3xl">
                    {research.overview}
                  </p>
                </div>
              </article>

              {/* Key Areas as interactive cards */}
              {research.keyAreas && research.keyAreas.length > 0 && (
                <article>
                  <h2 className="font-display text-xl font-medium text-text mb-6 flex items-center gap-2">
                    <Target className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
                    Key Research Areas
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {research.keyAreas.map((area, index) => (
                      <div
                        key={index}
                        className="group relative rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/30 transition-colors">
                            <Brain className="h-5 w-5 text-accent" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <span className="font-mono text-xs text-faint block mb-1">
                              Area {index + 1}
                            </span>
                            <p className="text-text leading-relaxed">{area}</p>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight className="h-5 w-5 text-accent" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* Significance */}
              {research.significance && (
                <article className="relative rounded-xl border border-acid/20 bg-acid/5 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-acid/10 border border-acid/20 flex items-center justify-center">
                      <Target className="h-5 w-5 text-acid" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-lg font-medium text-text mb-2 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-acid" aria-hidden="true" />
                        Significance & Impact
                      </h2>
                      <p className="text-muted leading-relaxed">
                        {research.significance}
                      </p>
                    </div>
                  </div>
                </article>
              )}
            </section>
          </div>

          {charts.length > 0 && <ChartsRenderer charts={charts as any} />}

          {mermaidOnly.length > 0 && (
            <MermaidDiagrams diagrams={mermaidOnly} />
          )}
        </div>
      </main>
    </>
  );
}