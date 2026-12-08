import Navbar from "./components/section/Navbar";
import Hero from "./components/section/Hero";
import About from "./components/section/About";
import Work from "./components/section/Work";
import Projects from "./components/section/Projects";
import Contact from "./components/section/Contact";
import ContactDock from "./components/section/ContactDock";
import { usePortfolioData } from "./hooks/usePortfolioData";

export default function App() {
  const { projects, experiences, profile, isLoading, error } =
    usePortfolioData();

  return (
    <div className="min-h-screen text-stone-100 selection:bg-amber-700/30">
      {/* Skip link for keyboard-only users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-amber-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex flex-col">
        <Hero profile={profile} />
        <About profile={profile} />
        <Work experiences={experiences} isLoading={isLoading} error={error} />
        <Projects projects={projects} isLoading={isLoading} error={error} />
        <Contact profile={profile} />
      </main>

      <ContactDock socials={profile?.socials} />
    </div>
  );
}
