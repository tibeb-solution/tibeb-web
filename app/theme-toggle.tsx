"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("radice-theme");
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
    window.localStorage.setItem("radice-theme", nextTheme);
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
      <span className="theme-toggle-knob" aria-hidden="true" />
    </button>
  );
}
