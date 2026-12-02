"use client"

import { useEffect } from "react"

export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => (el.dataset.revealed = "true"))
      return
    }

    root.classList.add("motion-ready")
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).dataset.revealed = "true"
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    )

    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      root.classList.remove("motion-ready")
    }
  }, [])

  return null
}
