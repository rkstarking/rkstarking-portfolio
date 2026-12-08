import { useState, useEffect } from "react";
import { PORTFOLIO_FALLBACK } from "../data/portfolioConfig";
import { supabase } from "../lib/supabaseClient";

export function usePortfolioData() {
  const [data, setData] = useState({
    profile: PORTFOLIO_FALLBACK.profile,
    experiences: PORTFOLIO_FALLBACK.experiences,
    projects: PORTFOLIO_FALLBACK.projects,
  });
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!supabase) return;
    let isMounted = true;

    async function fetchPortfolio() {
      setIsLoading(true);
      try {
        const [projectsRes, workRes] = await Promise.all([
          supabase
            .from("projects")
            .select("*")
            .order("display_order", { ascending: true }),
          supabase
            .from("experiences")
            .select("*")
            .order("display_order", { ascending: true }),
        ]);

        if (projectsRes.error) throw projectsRes.error;
        if (workRes.error) throw workRes.error;

        if (isMounted) {
          setData((prev) => ({
            ...prev,
            // Keep fallback projects if the Supabase table is still empty
            projects:
              projectsRes.data?.length > 0
                ? projectsRes.data
                : PORTFOLIO_FALLBACK.projects,
            experiences: workRes.data ?? PORTFOLIO_FALLBACK.experiences,
          }));
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchPortfolio();
    return () => {
      isMounted = false;
    };
  }, []);

  return { ...data, isLoading, error };
}
