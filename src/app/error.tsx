"use client"

import { motion } from "framer-motion"
import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Portfolio route error:", error)
  }, [error])
  return (
    <main className="min-h-screen grid place-items-center content-center py-[40px] px-[24px] bg-[radial-gradient(circle_at_70%_30%,rgba(46,112,172,0.18),transparent_26%),var(--color-ink)] text-center">
      <motion.p
        className="font-mono text-[9px] text-gold tracking-[0.08em]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        SYSTEM / RECOVERY
      </motion.p>
      <motion.h1
        className="text-[clamp(54px,8vw,128px)] font-bold tracking-[-0.08em] leading-[0.85] my-[22px]"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        A route took an
        <br />
        <em className="font-serif italic font-normal text-[1em]">
          unexpected turn.
        </em>
      </motion.h1>
      <p className="max-w-[430px] text-muted leading-[1.7] block mx-auto text-[13px]">
        Nothing is lost. Try the page again, or return to the archive.
      </p>
      <div className="flex justify-center gap-[11px] flex-wrap mt-[32px]">
        <button
          className="border border-line rounded-full bg-transparent py-[11px] px-[14px] text-paper text-[10px] cursor-pointer transition-all duration-250 ease-editorial hover:bg-paper hover:text-ink motion-reduce:transition-none"
          onClick={reset}
        >
          Try again ↗
        </button>
        <a
          className="border border-line rounded-full bg-transparent py-[11px] px-[14px] text-paper text-[10px] cursor-pointer transition-all duration-250 ease-editorial hover:bg-paper hover:text-ink motion-reduce:transition-none"
          href="/"
        >
          Return home →
        </a>
      </div>
    </main>
  )
}
