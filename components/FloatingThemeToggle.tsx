"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function FloatingThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/80 dark:bg-zinc-900/80 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-yellow-50 dark:hover:bg-yellow-500/10 hover:border-yellow-500/40 hover:text-yellow-600 dark:hover:text-yellow-500 shadow-lg hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] backdrop-blur-md transition-all duration-300 cursor-pointer"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}
