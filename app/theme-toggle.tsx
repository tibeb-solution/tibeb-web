"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("tibeb-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initializedTheme = document.documentElement.dataset.theme;
    const nextTheme: Theme =
      initializedTheme === "dark" || initializedTheme === "light"
        ? initializedTheme
        : savedTheme === "dark" || savedTheme === "light"
          ? savedTheme
          : preferredTheme;

    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("tibeb-theme", nextTheme);
    setTheme(nextTheme);
  }

  return (
    <button
      className={`theme-toggle${theme === "dark" ? " is-dark" : ""}`}
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M20.1 15.4A8.5 8.5 0 0 1 8.6 3.9a8.5 8.5 0 1 0 11.5 11.5Z" />
        </svg>
      )}
    </button>
  );
}
