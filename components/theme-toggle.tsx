"use client"

import { Moon, Sun } from "lucide-react"

// The class on <html> is the only state; the script in app/layout.tsx sets it
// before the first paint.
export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-accent" aria-label="Switch between light and dark">
      <Sun className="hidden h-5 w-5 dark:block" />
      <Moon className="h-5 w-5 dark:hidden" />
    </button>
  )
}
