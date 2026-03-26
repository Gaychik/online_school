"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

import { NAV_LINKS } from "@/config/navigation"

export function Header() {
  const [activeSection, setActiveSection] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  // Scroll spy with requestAnimationFrame
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          let current = ""

          NAV_LINKS.forEach((link) => {
            const section = document.querySelector(link.href)
            if (!section) return

            const rect = section.getBoundingClientRect()
            if (rect.top <= 120 && rect.bottom >= 120) {
              current = link.href
            }
          })

          setActiveSection(current)

          const scrollY = window.scrollY
          if (scrollY > lastScrollY.current && scrollY > 100) {
            setIsHidden(true)
          } else {
            setIsHidden(false)
          }
          lastScrollY.current = scrollY
          ticking.current = false
        })
        ticking.current = true
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleScrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (!el) return

    const y = el.getBoundingClientRect().top + window.scrollY - 100

    window.scrollTo({ top: y, behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          "bg-background/80 backdrop-blur-xl border-b",
          isHidden && "-translate-y-full"
        )}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="font-bold text-lg">
              LOGO
            </Link>

            {/* NAV */}
            <div className="relative hidden lg:flex items-center gap-1 p-1 bg-muted/40 rounded-full">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href

                return (
                  <button
                    key={link.href}
                    onClick={() => handleScrollTo(link.href)}
                    className={cn(
                      "relative z-10 px-4 py-2 text-sm rounded-full",
                      "transition-all duration-300 ease-out",
                      "cursor-pointer hover:scale-105 active:scale-95",
                      isActive
                        ? "text-foreground bg-background shadow-sm"
                        : "text-foreground/60 hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </button>
                )
              })}
            </div>

            {/* Burger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay - Full Screen */}
      <div
        className={cn(
          "fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity lg:hidden z-[60]",
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-[320px] bg-background shadow-2xl z-[70]",
          "transform transition-transform duration-300 ease-in-out",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header with close button - Fixed at top */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b bg-background z-10">
          <span className="font-bold text-lg">Меню</span>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Navigation links - Scrollable content */}
        <nav className="flex flex-col p-6 gap-2 overflow-y-auto max-h-[calc(100vh-80px)]">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleScrollTo(link.href)}
              className={cn(
                "text-left px-4 py-3 rounded-lg text-base font-medium",
                "transition-all duration-200 cursor-pointer",
                "hover:bg-muted active:scale-[0.98]",
                activeSection === link.href 
                  ? "bg-primary text-primary-foreground" 
                  : "text-foreground"
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}
