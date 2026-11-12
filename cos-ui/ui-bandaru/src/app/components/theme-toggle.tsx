"use client";

// import { useTheme } from '@/components/theme-provider';
import { useTheme } from "./theme-provider";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: "var(--primary-btn-light)",
        color: "var(--text-inverse)",
        padding: "0.24rem",
        borderRadius: "0.375rem",
        border: "none",
        cursor: "pointer",
        lineHeight: "1.04",
      }}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
