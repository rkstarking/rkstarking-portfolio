import AboutImg from "../../assets/about.png";
import { PORTFOLIO_FALLBACK } from "../../data/portfolioConfig";

export default function About({ profile = PORTFOLIO_FALLBACK.profile }) {
  const { name, bio, about_image_url, skills = [] } = profile || {};

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto my-16 w-11/12 max-w-6xl overflow-hidden rounded-xl border border-espresso bg-cream shadow-sm"
    >
      <h2
        id="about-heading"
        className="bg-mocha py-4 text-center text-2xl font-bold text-cream"
      >
        About Me
      </h2>

      <div className="flex flex-col lg:flex-row">
        {/* Left Column: Avatar & Bio */}
        <div className="flex w-full flex-col items-center justify-center gap-6 border-b border-espresso p-6 sm:p-10 lg:w-2/3 lg:border-r lg:border-b-0">
          <img
            src={about_image_url || AboutImg}
            alt={`Illustration representing ${name || "the developer"}`}
            className="h-auto w-full max-w-xs object-contain"
          />
          <p className="max-w-2xl text-base leading-relaxed text-espresso">
            {bio}
          </p>
        </div>

        {/* Right Column: Categorized Tech Stack */}
        <div className="w-full p-6 sm:p-8 lg:w-1/3">
          {skills.length > 0 ? (
            <ul className="space-y-6">
              {skills.map((group) => (
                <li key={group.id || group.category}>
                  <h3 className="mb-2 text-lg font-semibold text-espresso">
                    {group.category}
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-mocha">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-mocha">Skills coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
