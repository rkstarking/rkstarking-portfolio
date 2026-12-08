import { ExternalLink, Code2 } from "lucide-react";
import fallbackImg from "../../assets/scrnshot.webp";

export default function ProjectCard({ project }) {
  if (!project) return null;

  const {
    title,
    description,
    tech_stack = [],
    live_url,
    github_url,
    image_url,
  } = project;

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-espresso bg-espresso p-5 text-cream shadow-md transition-transform hover:-translate-y-1">
      <div>
        <div className="mb-4 overflow-hidden rounded-lg border border-cream/10 bg-mocha/30">
          <img
            src={image_url || fallbackImg}
            alt={`${title} application screenshot`}
            loading="lazy"
            className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <h3 className="text-xl font-bold tracking-tight text-cream">{title}</h3>

        <p className="mt-2 text-sm leading-relaxed text-sand/90">
          {description}
        </p>

        {/* Tech Stack Badges */}
        {tech_stack.length > 0 && (
          <ul
            aria-label={`Technologies used in ${title}`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {tech_stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-mocha/70 px-2.5 py-0.5 text-xs font-medium text-cream"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action Links */}
      <div className="mt-6 flex items-center gap-4 border-t border-cream/15 pt-4 text-sm font-semibold">
        {live_url && (
          <a
            href={live_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View live demo for ${title}`}
            className="inline-flex items-center gap-1.5 text-cream transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Live Demo</span>
          </a>
        )}

        {github_url && (
          <a
            href={github_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code for ${title} on GitHub`}
            className="inline-flex items-center gap-1.5 text-sand transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            <Code2 className="h-4 w-4" />
            <span>Source Code</span>
          </a>
        )}
      </div>
    </article>
  );
}
