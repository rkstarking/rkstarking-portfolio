import ProjectCard from "../card/ProjectCard";
import { PORTFOLIO_FALLBACK } from "../../data/portfolioConfig";

export default function Projects({
  projects = PORTFOLIO_FALLBACK.projects,
  isLoading = false,
  error = null,
}) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto my-16 w-11/12 max-w-6xl overflow-hidden rounded-xl border border-espresso bg-cream shadow-sm"
    >
      <h2
        id="projects-heading"
        className="bg-mocha py-4 text-center text-2xl font-bold text-cream"
      >
        My Projects
      </h2>

      <div className="p-6 sm:p-8">
        {error && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-center text-sm font-medium text-red-900"
          >
            Failed to load projects: {error}
          </p>
        )}

        {isLoading ? (
          <div
            aria-busy="true"
            aria-label="Loading projects"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-96 animate-pulse rounded-xl bg-espresso/20"
              />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-base font-medium text-mocha">
            No projects published yet. Check back soon!
          </p>
        )}
      </div>
    </section>
  );
}
