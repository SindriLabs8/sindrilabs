"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function NotFound() {
  const router = useRouter()
  return (
    <main className="relative overflow-hidden min-h-screen grid place-items-center content-center py-[40px] px-[24px] bg-[radial-gradient(circle_at_70%_30%,rgba(46,112,172,0.18),transparent_26%),var(--color-ink)] text-center">
      <div className="absolute inset-0 opacity-32 bg-[linear-gradient(rgba(135,192,244,0.11)_1px,transparent_1px),linear-gradient(90deg,rgba(135,192,244,0.11)_1px,transparent_1px)] bg-size-[52px_52px] mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <motion.section
        className="relative z-2"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-[9px] text-gold tracking-[0.08em]">
          404 / LOST IN THE SYSTEM
        </p>
        <h1 className="text-[clamp(54px,8vw,128px)] font-bold tracking-[-0.08em] leading-[0.85] my-[22px]">
          Wrong route.
          <br />
          <em className="font-serif italic font-normal text-[1em]">
            Right instinct.
          </em>
        </h1>
        <span className="max-w-[430px] text-muted leading-[1.7] block mx-auto text-[13px]">
          This page does not exist, but the rest of the archive is ready when
          you are.
        </span>
        <div className="flex justify-center gap-[11px] flex-wrap mt-[32px]">
          <Link
            className="border border-line rounded-full bg-paper py-[11px] px-[14px] text-ink text-[10px] cursor-pointer transition-all duration-250 ease-editorial motion-reduce:transition-none"
            href="/"
          >
            Return home ↗
          </Link>
          <button
            className="border border-line rounded-full bg-transparent py-[11px] px-[14px] text-paper text-[10px] cursor-pointer transition-all duration-250 ease-editorial motion-reduce:transition-none"
            onClick={() => router.back()}
          >
            Go back
          </button>
          <Link
            className="border border-line rounded-full bg-transparent py-[11px] px-[14px] text-paper text-[10px] cursor-pointer transition-all duration-250 ease-editorial motion-reduce:transition-none"
            href="/projects"
          >
            Explore work →
          </Link>
        </div>
      </motion.section>
    </main>
  )
}
