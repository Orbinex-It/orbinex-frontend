"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    const isDark =
      resolvedTheme === "dark" ||
      (!resolvedTheme && document.documentElement.classList.contains("dark"));

    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="
        group relative inline-flex
        size-11 shrink-0
        cursor-pointer
        items-center justify-center
        overflow-hidden rounded-full
        border border-border
        bg-card
        text-foreground
        shadow-sm
        transition-all duration-300
        hover:border-brand-500/50
        hover:bg-brand-50
        hover:shadow-lg
        hover:shadow-brand-500/15
        dark:hover:bg-brand-500/10
        dark:hover:shadow-brand-500/20
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-brand-500
      "
    >
      {/* Background Glow */}
      <span
        aria-hidden="true"
        className="
          absolute inset-0
          rounded-full
          bg-brand-500/10
          opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Moon Icon - Light Mode */}
      <Moon
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
        className="
          absolute
          rotate-0 scale-100
          text-brand-600
          transition-all duration-500
          group-hover:-rotate-12
          dark:rotate-90
          dark:scale-0
          motion-reduce:transition-none
        "
      />

      {/* Sun Icon - Dark Mode */}
      <Sun
        size={21}
        strokeWidth={1.8}
        aria-hidden="true"
        className="
          absolute
          -rotate-90 scale-0
          text-brand-300
          transition-all duration-500
          dark:rotate-0
          dark:scale-100
          dark:group-hover:rotate-45
          motion-reduce:transition-none
        "
      />
    </button>
  );
}
