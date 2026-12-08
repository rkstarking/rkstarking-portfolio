import HeroImg from "../../assets/Hero.png";
import { PORTFOLIO_FALLBACK } from "../../data/portfolioConfig";

export default function Hero({ profile = PORTFOLIO_FALLBACK.profile }) {
  const { name, role, tagline, avatar_url, resume_url } = profile || {};

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="mx-auto flex w-11/12 max-w-6xl flex-col items-center gap-10 px-4 py-12 lg:flex-row lg:py-20"
    >
      {/* Hero Illustration / Portrait */}
      <div className="flex w-full justify-center lg:w-1/2">
        <img
          src={avatar_url || HeroImg}
          alt={`${name || "Developer"} portrait illustration`}
          className="h-auto w-full max-w-md object-contain"
        />
      </div>

      {/* Hero Copy & CTAs */}
      <div className="flex w-full flex-col justify-center text-center lg:w-1/2 lg:text-left">
        <h1
          id="hero-heading"
          className="mb-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl lg:text-6xl"
        >
          {name}
        </h1>

        <p className="mb-8 text-lg font-medium text-espresso/80 sm:text-xl">
          {role}
        </p>

        <blockquote className="mb-10 w-full rounded-xl border border-espresso/15 bg-cream p-6 text-base leading-relaxed text-espresso shadow-sm sm:p-8 lg:max-w-xl">
          &ldquo;{tagline}&rdquo;
        </blockquote>

        <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <a
            href="#projects"
            className="rounded-xl bg-bronze px-6 py-3 font-bold text-cream shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            View Projects
          </a>

          {resume_url && (
            <a
              href={resume_url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border-2 border-bronze bg-transparent px-6 py-3 font-bold text-espresso transition-colors hover:bg-bronze hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
            >
              Download Resume
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
