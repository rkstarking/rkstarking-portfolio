import { MessageCircle, Mail, ArrowUp } from "lucide-react";
import { PORTFOLIO_FALLBACK } from "../../data/portfolioConfig";

const InstagramIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const GithubIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const SOCIAL_CONFIG = [
  { key: "github", name: "GitHub", icon: GithubIcon },
  { key: "linkedin", name: "LinkedIn", icon: LinkedinIcon },
  { key: "email", name: "Email", icon: Mail, isEmail: true },
  { key: "instagram", name: "Instagram", icon: InstagramIcon },
  { key: "whatsapp", name: "WhatsApp", icon: MessageCircle },
  { key: "facebook", name: "Facebook", icon: FacebookIcon },
];

export default function ContactDock({
  socials = PORTFOLIO_FALLBACK.profile.socials,
}) {
  const activeLinks = SOCIAL_CONFIG.filter((item) =>
    Boolean(socials?.[item.key]),
  );

  return (
    <footer className="mx-auto mt-10 mb-8 w-11/12 max-w-6xl">
      <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-espresso bg-espresso p-5 text-sand shadow-md sm:flex-row sm:px-8">
        <p className="text-xs font-medium text-sand/80">
          &copy; {new Date().getFullYear()} Roushan Kumar. Built with React
          &amp; Tailwind CSS.
        </p>

        {activeLinks.length > 0 && (
          <nav
            aria-label="Social media profiles"
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {activeLinks.map(({ key, name, icon: Icon, isEmail }) => {
              const rawValue = socials[key];
              const href =
                isEmail && !rawValue.startsWith("mailto:")
                  ? `mailto:${rawValue}`
                  : rawValue;

              return (
                <a
                  key={key}
                  href={href}
                  aria-label={name}
                  title={name}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-cream text-espresso shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-bronze hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </nav>
        )}

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-cream transition-colors hover:bg-mocha/60 focus-visible:outline-2 focus-visible:outline-cream"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
