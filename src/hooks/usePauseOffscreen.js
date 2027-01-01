import { useEffect } from "react";

export default function usePauseOffscreen(selector = "#menu") {
  useEffect(() => {
    const target = document.querySelector(selector);
    if (!target) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        document.documentElement.classList.toggle("hero-paused", !entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    const onVisibility = () => {
      document.documentElement.classList.toggle("page-hidden", document.hidden);
    };

    observer.observe(target);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.classList.remove("hero-paused", "page-hidden");
    };
  }, [selector]);
}
