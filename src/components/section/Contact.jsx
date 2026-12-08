import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useContactForm } from "../../hooks/useContactForm";
import { PORTFOLIO_FALLBACK } from "../../data/portfolioConfig";

const INPUT_STYLES =
  "w-full rounded-lg border border-espresso/30 bg-cream px-4 py-2.5 text-espresso placeholder:text-mocha/60 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-bronze";

export default function Contact({ profile = PORTFOLIO_FALLBACK.profile }) {
  const { formData, status, errorMessage, handleChange, handleSubmit } =
    useContactForm();

  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto my-16 w-11/12 max-w-6xl rounded-xl bg-espresso p-6 text-cream shadow-md sm:p-10"
    >
      <div className="mx-auto max-w-2xl">
        <h2
          id="contact-heading"
          className="mb-2 text-2xl font-bold sm:text-3xl"
        >
          Contact Me
        </h2>
        <p className="mb-8 text-sm leading-relaxed text-sand sm:text-base">
          Have a role, project, or question in mind? Send a message below
          {profile?.email && (
            <>
              {" "}
              or email me directly at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-semibold text-cream underline decoration-bronze underline-offset-4 hover:text-sand"
              >
                {profile.email}
              </a>
            </>
          )}
          .
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-bold text-cream">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
              required
              className={INPUT_STYLES}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-bold text-cream">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
              required
              className={INPUT_STYLES}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-bold text-cream">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about the opportunity or project..."
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
              required
              className={`${INPUT_STYLES} resize-y`}
            />
          </div>

          {/* Live Feedback Banners */}
          {status === "success" && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-950/50 p-3.5 text-sm text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Message sent! Thanks for reaching out—I&apos;ll get back to you
                soon.
              </span>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/50 p-3.5 text-sm text-red-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-bronze px-6 py-3 font-bold text-cream shadow-sm transition-all hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
