import Link from "next/link";
import { research } from "@/data/research";

export function ResearchList() {
  return (
    <div className="space-y-6">
      {research.map((item) => (
        <ResearchCard key={item.id} research={item} />
      ))}
    </div>
  );
}

function ResearchCard({ research: item }: { research: any }) {
  return (
    <Link
      href={item.href}
      className="group block rounded-lg border border-line p-6 hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/5 bg-surface/50 backdrop-blur-sm"
    >
      <div className="flex flex-col">
        <div className="mb-3">
          <h3 className="font-display text-2xl font-medium text-text group-hover:text-accent transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-muted leading-relaxed mb-5">
            {item.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {item.topics.map((topic: string) => (
              <span
                key={topic}
                className="font-mono text-xs px-2.5 py-1 rounded-full bg-surface border border-line text-muted group-hover:border-accent/50 transition-colors"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}