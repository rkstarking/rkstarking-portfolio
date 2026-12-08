import { PORTFOLIO_FALLBACK } from "../../data/portfolioConfig";

export default function Work({
  availability = PORTFOLIO_FALLBACK.availability,
  experiences = [],
  isLoading = false,
  error = null,
}) {
  const { is_open, headline, summary, cta_label, cta_href } =
    availability || {};

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto my-12 w-11/12 max-w-6xl space-y-6"
    >
      {/* Availability / Hire-Me Banner */}
      {is_open && (
        <div className="flex flex-col items-center justify-between gap-5 rounded-xl bg-espresso p-6 text-center text-sand shadow-md sm:p-8 md:flex-row md:text-left">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-emerald-400"
              />
              <h2
                id="work-heading"
                className="text-sm font-bold tracking-wider text-cream uppercase"
              >
                {headline || "Work & Availability"}
              </h2>
            </div>

            <p className="max-w-3xl text-base leading-relaxed font-semibold text-sand sm:text-lg">
              {summary}
            </p>
          </div>

          <a
            href={cta_href || "#contact"}
            className="shrink-0 rounded-xl bg-cream px-6 py-3 font-bold text-espresso shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            {cta_label || "Contact Me"}
          </a>
        </div>
      )}

      {/* Optional Experience Timeline (renders when Supabase `experiences` rows exist) */}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/40 bg-red-950/20 p-4 text-sm text-red-700"
        >
          Unable to load work history: {error}
        </p>
      )}

      {isLoading ? (
        <div
          className="h-28 animate-pulse rounded-xl bg-cream/60"
          aria-busy="true"
        />
      ) : (
        experiences.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-xl border border-espresso/20 bg-cream p-6 text-espresso shadow-sm"
              >
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">{exp.role}</h3>
                  <span className="text-xs font-semibold text-mocha">
                    {exp.duration}
                  </span>
                </div>
                <p className="mb-3 text-sm font-semibold text-bronze">
                  {exp.company}
                </p>
                {exp.highlights?.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 text-sm text-espresso/90">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )
      )}
    </section>
  );
}
