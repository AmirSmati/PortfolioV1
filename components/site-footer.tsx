import { site } from "@/data/site";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-surface/50 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-display text-sm font-medium text-text mb-4">
              {site.name}
            </h3>
            <p className="font-mono text-xs text-muted">
              {site.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-medium text-text mb-4">
              Contact
            </h3>
            <ul className="space-y-3 font-mono text-xs text-muted">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.universityEmail}`}
                  className="hover:text-accent transition-colors"
                >
                  {site.universityEmail}
                </a>
              </li>
              <li>
                <span>{site.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-medium text-text mb-4">
              Connect
            </h3>
            <ul className="space-y-3 font-mono text-xs text-muted">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <p className="font-mono text-xs text-faint">
            © {currentYear} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}