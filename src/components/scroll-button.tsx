"use client"

import { scrollToSection } from "@/lib/scroll"
import type { ReactNode } from "react"

export default function ScrollButton({
  targetId,
  as = "button",
  className,
  children,
}: {
  targetId: string
  as?: "button" | "a"
  className?: string
  children: ReactNode
}) {
  if (as === "a") {
    return (
      <a
        href={`#${targetId}`}
        className={className}
        onClick={(event) => {
          event.preventDefault()
          scrollToSection(targetId)
        }}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => scrollToSection(targetId)}
    >
      {children}
    </button>
  )
}
