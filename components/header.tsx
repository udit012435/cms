"use client"

import { usePathname } from "next/navigation"

export function Header() {
  const pathname = usePathname()

  const getTitle = () => {
    switch (pathname) {
      case "/":
        return "Dashboard"
      case "/campaigns":
        return "Campaigns"
      case "/settings":
        return "Settings"
      default:
        return "Campaign Manager"
    }
  }

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-8">
      <h2 className="text-2xl font-bold text-card-foreground">{getTitle()}</h2>
    </header>
  )
}
