import { site } from "@/data/site";

export const metadata = {
  title: "Contact — Get in Touch",
  description: "Contact Amir Smati — AI Engineer, Researcher, Builder.",
};

export default function ContactPage() {
  return (
    <main id="main" className="relative z-10 pt-32 pb-20 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <div className="mb-6">
            <h1 className="font-display text-3xl md:text-4xl font-medium">
              Contact
            </h1>
          </div>
          <p className="text-muted max-w-2xl">
            I am open to research collaborations, internships, and opportunities to
            work on advanced AI engineering projects.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Get in Touch
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              If you are interested in collaborating on research, discussing AI engineering
              challenges, or exploring opportunities, please feel free to reach out.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded border border-line p-6">
                <h3 className="font-mono text-xs text-faint mb-2">EMAIL</h3>
                <a
                  href={`mailto:${site.email}`}
                  className="text-text hover:text-accent transition-colors font-mono text-sm block mb-2"
                >
                  {site.email}
                </a>
                <a
                  href={`mailto:${site.universityEmail}`}
                  className="text-muted hover:text-accent transition-colors font-mono text-sm block"
                >
                  {site.universityEmail}
                </a>
              </div>

              <div className="rounded border border-line p-6">
                <h3 className="font-mono text-xs text-faint mb-2">LOCATION</h3>
                <p className="text-text font-mono text-sm">{site.location}</p>
              </div>

              <div className="rounded border border-line p-6">
                <h3 className="font-mono text-xs text-faint mb-2">GITHUB</h3>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text hover:text-accent transition-colors font-mono text-sm"
                >
                  {site.github}
                </a>
              </div>

              <div className="rounded border border-line p-6">
                <h3 className="font-mono text-xs text-faint mb-2">LINKEDIN</h3>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text hover:text-accent transition-colors font-mono text-sm"
                >
                  {site.linkedin}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-line">
            <h2 className="font-display text-2xl font-medium text-text mb-4">
              Availability
            </h2>
            <p className="text-acid font-mono text-sm">
              {site.availability}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}