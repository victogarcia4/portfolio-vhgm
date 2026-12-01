"use client";

import { Moon, Sun } from "@phosphor-icons/react";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.classList.add("theme-changing");
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    // Apply both text and background colors together, without an unreadable fade.
    void root.offsetHeight;
    requestAnimationFrame(() => root.classList.remove("theme-changing"));

    try {
      localStorage.setItem("vhgm-theme", theme);
    } catch {
      // The toggle still works when browser storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title="Change color theme"
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-tint/10 px-3 text-xs font-semibold text-copy transition-colors hover:bg-tint/10 hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]"
    >
      <span className="theme-to-light items-center gap-1.5">
        <Sun size={17} aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Light mode</span>
      </span>
      <span className="theme-to-dark items-center gap-1.5">
        <Moon size={17} aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Dark mode</span>
      </span>
    </button>
  );
}
