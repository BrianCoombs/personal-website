"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

const navItems = [
  { name: "Home", href: "/#home" },
  { name: "Games", href: "/#games" },
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Blog", href: "/blog" },
]

export function Navigation() {
  const onBlog = usePathname().startsWith("/blog")

  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      <div className="container flex h-14 items-center justify-between">
        <nav aria-label="Main" className="-ml-2 flex items-center text-[15px] font-semibold sm:gap-2">
          {navItems.map(item => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={item.href === "/blog" && onBlog ? "page" : undefined}
              className={cn(
                "flex h-11 items-center px-2 underline-offset-[6px] hover:underline",
                item.href === "/blog" && onBlog && "underline"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
