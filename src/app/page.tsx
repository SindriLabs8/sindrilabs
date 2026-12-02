"use client"

import { certifications } from "@/constants/certification"
import { chapters } from "@/constants/chapters"
import { domains } from "@/constants/domains"
import { projects } from "@/constants/projects"
import { testimonials } from "@/constants/testimonials"
import Image from "next/image"
import { useEffect, useState, type ReactNode } from "react"
import type { IconType } from "react-icons"
import { FaCode, FaCreditCard, FaJava, FaServer } from "react-icons/fa6"
import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiLaravel,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"

type I = "arrow" | "github" | "mail" | "x" | "external" | "plus"
function Icon({
  n,
  size = 17,
  className,
}: {
  n: I
  size?: number
  className?: string
}) {
  const p: Record<I, ReactNode> = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    external: (
      <>
        <path d="M14 5h5v5" />
        <path d="m19 5-9 9" />
        <path d="M19 13v6H5V5h6" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    github: (
      <path d="M8 20c-4 1.2-4-2-5.5-2.5M15.5 22v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C7.7 4.3 6.7 4.6 6.7 4.6a4.2 4.2 0 0 0-.1 3.1 4.6 4.6 0 0 0-1.2 3.1c0 4.7 2.8 5.7 5.5 6a2.7 2.7 0 0 0-.8 2.1V22" />
    ),
    x: <path d="M5 4l14 16M19 4 5 20" />,
    plus: <path d="M12 5v14M5 12h14" />,
  }
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {p[n]}
    </svg>
  )
}

const skillIcons: Record<string, IconType> = {
  "Next.js App Router": SiNextdotjs,
  "React 19": SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS v4": SiTailwindcss,
  "shadcn/ui": SiShadcnui,
  Supabase: SiSupabase,
  PostgreSQL: SiPostgresql,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  "REST API": FaServer,
  "Server Actions": FaCode,
  "Supabase Client": SiSupabase,
  Midtrans: FaCreditCard,
  Docker: SiDocker,
  "C++": SiCplusplus,
  Java: FaJava,
  PHP: SiPhp,
  Laravel: SiLaravel,
}

function SkillLogo({ skill }: { skill: string }) {
  const Mark = skillIcons[skill] ?? FaCode
  return (
    <span
      className="relative z-1 grid place-items-center w-[47px] h-[47px] max-[640px]:w-[38px] max-[640px]:h-[38px] border border-white/40 rounded-full font-mono font-bold text-[12px] tracking-[-0.1em] uppercase text-[#f3f2ee] transition-colors duration-[450ms] ease-editorial group-hover:border-gold group-hover:text-gold [&_svg]:w-[25px] [&_svg]:h-[25px] group-hover:[&_svg]:drop-shadow-[0_0_8px_rgba(212,175,55,0.18)]"
      aria-hidden="true"
    >
      <Mark />
    </span>
  )
}

const toneHoverClasses: Record<string, string> = {
  violet: "hover:bg-[#191828]",
  blue: "hover:bg-[#111e2a]",
  amber: "hover:bg-[#211b13]",
  mint: "hover:bg-[#10211f]",
}

const wordMarkClass =
  "relative inline-block px-[8px] max-[640px]:px-[4px] tracking-[inherit] leading-[1.22] text-[#13181c] border-[2px] max-[640px]:border border-[#69bdf5] rounded-[99px] bg-[rgba(233,237,241,0.74)] shadow-[0_0_0_3px_#e9edf1] max-[640px]:shadow-[0_0_0_2px_#e9edf1] whitespace-nowrap animate-[word-inline-scan_6.8s_cubic-bezier(0.65,0,0.35,1)_infinite_both] motion-reduce:animate-none"

export default function App() {
  const [active, setActive] = useState("intro"),
    [hidden, setHidden] = useState(false),
    [scrollProgress, setScrollProgress] = useState(0),
    [testimonialIndex, setTestimonialIndex] = useState(0),
    [dragStart, setDragStart] = useState<number | null>(null),
    [activeExperience, setActiveExperience] = useState(0)
  const nav = [
    ["intro", "Index"],
    ["work", "Work"],
    ["thinking", "Skills"],
    ["certifications", "Credentials"],
    ["journey", "Experience"],
    ["contact", "Contact"],
  ] as const
  useEffect(() => {
    let last = 0,
      frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY,
        max = document.documentElement.scrollHeight - window.innerHeight,
        ratio = max > 0 ? Math.min(y / max, 1) : 0
      document.documentElement.style.setProperty(
        "--scroll-ratio",
        ratio.toFixed(4),
      )
      setScrollProgress(Math.round(ratio * 100))
      setHidden(y > 130 && y > last)
      last = y
      const marker = window.innerHeight * 0.34
      let current = "intro"
      nav.forEach(([id]) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= marker)
          current = id
      })
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActiveExperience(
              Number((entry.target as HTMLElement).dataset.experienceIndex),
            )
        }),
      { threshold: 0.55 },
    )
    document
      .querySelectorAll<HTMLElement>("[data-experience-index]")
      .forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    setActive(id)
    window.scrollTo({
      top: Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - 94,
      ),
      behavior: "smooth",
    })
  }
  const showTestimonial = (direction: 1 | -1) =>
    setTestimonialIndex(
      (index) =>
        (index + direction + testimonials.length) % testimonials.length,
    )
  const finishTestimonialDrag = (clientX: number) => {
    if (dragStart === null) return
    const distance = clientX - dragStart
    if (Math.abs(distance) > 42) showTestimonial(distance < 0 ? 1 : -1)
    setDragStart(null)
  }
  return (
    <main>
      <div aria-hidden="true">
        <svg className="hidden" viewBox="0 0 32 40" fill="none">
          <path
            d="M3 2v31.5l8.3-7 5.7 11.2 5.3-2.7-5.6-11.1H28L3 2Z"
            fill="#2D9CFF"
            stroke="#F5FAFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div
        className="fixed top-0 left-0 right-0 z-130 h-[5px] bg-white/15 pointer-events-none isolate motion-reduce:hidden"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={scrollProgress}
      >
        <i
          className="block w-full h-full origin-left bg-linear-to-r from-[#6aaee8] to-[#b9dbf6] shadow-[0_1px_10px_rgba(90,166,232,0.56)] will-change-transform transition-transform duration-120 ease-out motion-reduce:transition-none"
          style={{ transform: "scaleX(var(--scroll-ratio, 0))" }}
        />
        <span className="fixed z-131 top-[14px] right-[27px] max-[800px]:top-[10px] max-[800px]:right-[14px] px-[7px] py-[5px] border border-[rgba(130,190,238,0.33)] rounded-[99px] bg-[rgba(9,12,16,0.9)] backdrop-blur-[10px] text-[#e4f1fc] font-mono text-[8px] tracking-[0.04em] opacity-100 transition-all duration-300 ease-editorial">
          {scrollProgress}%
        </span>
      </div>
      <nav
        className={`fixed top-[18px] left-1/2 w-[min(1240px,calc(100%-44px))] max-[800px]:w-[calc(100%-24px)] h-[58px] pl-[13px] pr-[9px] border border-line rounded-[16px] bg-[rgba(12,12,12,0.64)] backdrop-blur-[18px] z-125 pointer-events-auto grid grid-cols-[1fr_auto_1fr] max-[800px]:grid-cols-[1fr_auto] items-center transition-[translate,background,box-shadow,border-color] duration-[550ms,450ms,450ms,450ms] ease-editorial ${
          hidden
            ? "-translate-x-1/2 -translate-y-[100px]"
            : "-translate-x-1/2 translate-y-0 shadow-[0_12px_32px_rgba(0,0,0,calc(0.06+var(--scroll-ratio,0)*0.16))]"
        }`}
      >
        <a
          href="#intro"
          className="flex items-center gap-[8px] font-mono text-[11px]"
          onClick={(event) => {
            event.preventDefault()
            go("intro")
          }}
        >
          <Image
            className="w-[24px] h-[24px] object-cover rounded-[7px]"
            src="/icon.jpg"
            alt="Triputra Harza"
            width={24}
            height={24}
            priority
          />
          <span>Triputra Harza</span>
        </a>
        <div className="flex max-[800px]:hidden p-[3px] rounded-[10px] bg-white/[0.03]">
          {nav.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`relative border-0 font-mono text-[10px] py-[7px] px-[12px] rounded-[7px] cursor-pointer transition-all duration-250 hover:bg-[#1b252f] hover:text-paper after:content-[''] after:absolute after:left-[12px] after:right-[12px] after:bottom-[3px] after:h-px after:bg-[#8dc3ef] after:origin-center after:transition-transform after:duration-300 after:ease-editorial ${
                active === id
                  ? "bg-[#1b252f] text-paper after:scale-x-100"
                  : "bg-transparent text-muted after:scale-x-0 hover:after:scale-x-[0.65]"
              }`}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="justify-self-end flex items-center gap-[11px]">
          <span
            className="mr-[1px] max-[800px]:block max-[800px]:mr-[3px] text-[#9fcaf0] font-mono text-[8px] tracking-[0.05em]"
            aria-label={`Scroll progress ${scrollProgress}%`}
          >
            {scrollProgress.toString().padStart(2, "0")}%
          </span>
          <a
            className="text-muted pt-[4px] max-[800px]:hidden"
            href="https://github.com/THRG1170"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon n="github" />
          </a>
          <button
            type="button"
            className="group flex items-center gap-[10px] border-0 bg-paper text-[#111] py-[10px] px-[13px] rounded-[9px] text-[10px] font-bold cursor-pointer transition-all duration-[350ms] ease-editorial hover:bg-gold hover:-translate-y-[2px] motion-reduce:transition-none"
            onClick={() => go("contact")}
          >
            Start a project{" "}
            <span className="transition-transform duration-300 ease-editorial group-hover:translate-x-[2px]">
              <Icon n="arrow" size={14} />
            </span>
          </button>
        </div>
      </nav>
      <section
        className="relative block min-h-svh p-0 bg-[#efeee9] text-[#0c0d0f] max-[800px]:min-h-0 max-[800px]:px-[12px] max-[800px]:pb-[12px] max-[800px]:bg-[#0c0d0f]"
        id="intro"
      >
        <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)] min-h-svh border-b border-[#111] max-[800px]:grid-cols-1 max-[800px]:min-h-0 max-[800px]:border max-[800px]:border-[#111]">
          <div
            className="relative flex flex-col items-start justify-center bg-[#efeee9] pt-[clamp(116px,13vh,160px)] px-[clamp(34px,5vw,78px)] pb-[55px] max-[800px]:min-h-[500px] max-[800px]:pt-[114px] max-[800px]:px-[22px] max-[800px]:pb-[76px]"
            data-reveal
          >
            <p className="m-0 font-mono text-[10px] tracking-[0.065em] uppercase absolute top-[98px] left-[clamp(34px,5vw,78px)] text-[#555] max-[800px]:top-[87px] max-[800px]:left-[22px] max-[800px]:text-[8px]">
              Triputra Harza / Full-stack engineer
            </p>
            <h1 className="max-w-[780px] m-0 text-[#050505] text-[clamp(76px,8.9vw,146px)] font-bold leading-[0.73] tracking-[-0.103em] max-[800px]:text-[clamp(52px,14vw,78px)] max-[800px]:leading-[0.8] max-[800px]:tracking-[-0.09em]">
              Software
              <br />
              built to feel
              <br />
              <em className="font-serif italic font-normal tracking-[-0.12em]">
                inevitable.
              </em>
            </h1>
            <p className="max-w-[450px] mt-[42px] mb-0 text-[#343434] font-mono text-[15px] leading-[1.55] tracking-[-0.035em] max-[800px]:max-w-[360px] max-[800px]:mt-[27px] max-[800px]:text-[12px] max-[800px]:leading-[1.6]">
              I design and build modern web products where considered interfaces
              meet durable engineering.
            </p>
            <div className="flex items-center gap-[18px] mt-[25px] max-[800px]:gap-[15px] max-[800px]:mt-[20px] max-[800px]:flex-wrap">
              <button
                type="button"
                className="group flex items-center gap-[10px] py-[13px] px-[14px] border border-[#0c0d0f] bg-[#0c0d0f] text-[#efeee9] font-mono text-[11px] font-semibold max-[800px]:text-[10px] cursor-pointer transition-all duration-300 ease-editorial hover:bg-[#3c7fb7] motion-reduce:transition-none"
                onClick={() => go("work")}
              >
                View selected work{" "}
                <span className="transition-transform duration-300 ease-editorial group-hover:translate-x-[3px]">
                  <Icon n="arrow" />
                </span>
              </button>
              <a
                className="flex items-center gap-[10px] border-0 border-b border-[#0c0d0f] bg-transparent text-[#0c0d0f] font-mono text-[11px] font-semibold max-[800px]:text-[10px] py-[13px] px-0 cursor-pointer transition-all duration-300 ease-editorial hover:translate-x-[4px] motion-reduce:transition-none"
                href="mailto:trahmadisyawal@gmail.com"
              >
                Start a conversation <Icon n="mail" />
              </a>
            </div>
            <p className="m-0 font-mono text-[10px] tracking-[0.065em] uppercase absolute bottom-[34px] left-[clamp(34px,5vw,78px)] text-[#666] max-[800px]:bottom-[27px] max-[800px]:left-[22px] max-[800px]:text-[8px]">
              01 / Introduction
            </p>
          </div>
          <figure
            className="group relative top-auto right-auto bottom-auto z-1 w-full h-full min-h-svh m-0 overflow-hidden rounded-none bg-[#272521] shadow-none max-[800px]:min-h-0 max-[800px]:aspect-[1/0.98] max-[800px]:h-auto"
            data-reveal
          >
            <Image
              className="block w-full h-full rounded-none object-cover object-center max-[800px]:object-[center_39%] grayscale contrast-105 transition-all duration-[550ms] ease-editorial group-hover:grayscale-0 group-hover:saturate-110 group-hover:contrast-[1.02] group-hover:scale-[1.025] mask-[linear-gradient(to_bottom,#000_0%,#000_77%,rgba(0,0,0,0.78)_88%,transparent_100%)] max-[800px]:mask-[linear-gradient(to_bottom,#000_0%,#000_72%,rgba(0,0,0,0.7)_89%,transparent_100%)]"
              src="/triputra-harza-portrait.jpeg"
              alt="Portrait of Triputra Harza"
              width={900}
              height={900}
              priority
            />
          </figure>
        </div>
      </section>
      <section
        className="py-[160px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:px-[24px] bg-[#090c10] bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[40px_40px]"
        id="work"
      >
        <header
          className="grid grid-cols-[1fr_2.2fr_1fr] max-[800px]:grid-cols-1 items-end gap-[24px] max-[800px]:gap-[15px] mb-[102px] max-[640px]:mb-[66px]"
          data-reveal
        >
          <span className="font-mono text-[10px] text-gold uppercase tracking-[0.06em]" />
          <h2 className="m-0 text-[clamp(50px,6vw,92px)] max-[800px]:text-[55px] tracking-[-0.075em] leading-[0.83] font-semibold">
            Projects with
            <br />
            <em className="font-serif italic font-normal text-[1.02em] tracking-[-0.08em]">
              a point of view.
            </em>
          </h2>
          <p className="text-muted text-[12px] leading-[1.65] max-w-[220px] max-[800px]:m-0">
            Six products, each shaped around a distinct user need and a real
            technical system.
          </p>
        </header>
        <div className="flex justify-between items-center mb-[18px] max-[640px]:mb-[12px] text-muted font-mono text-[9px] tracking-[0.08em] uppercase">
          <span>Selected projects</span>
          <span>
            {projects.length.toString().padStart(2, "0")} in the archive
          </span>
        </div>
        <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[14px]">
          {projects.map((p, i) => (
            <a
              data-reveal
              className={`group min-h-[350px] max-[640px]:min-h-[292px] p-[22px] max-[640px]:p-[18px] flex flex-col justify-between gap-[36px] max-[640px]:gap-[26px] border border-white/[0.13] rounded-[14px] bg-[#141619] text-paper no-underline transition-all duration-[450ms] ease-editorial hover:-translate-y-[5px] hover:border-white/[0.29] hover:shadow-[0_20px_44px_rgba(0,0,0,0.26)] nth-[2]:delay-[80ms] nth-[3]:delay-[160ms] nth-[4]:delay-[50ms] nth-[5]:delay-[130ms] nth-[6]:delay-[210ms] motion-reduce:transition-none ${
                toneHoverClasses[p.tone] ?? "hover:bg-[#1a1d21]"
              }`}
              key={p.name}
              href={p.url}
              rel="noreferrer"
              aria-label={`Open ${p.name}`}
            >
              <div className="grid grid-cols-[auto_1fr_auto] gap-[12px] items-start text-[#92979b] font-mono text-[9px] leading-[1.35] tracking-[0.065em] uppercase">
                <span>0{i + 1}</span>
                <span className="max-w-[130px]">{p.type}</span>
                <Icon
                  n="external"
                  size={15}
                  className="text-gold transition-transform duration-[400ms] ease-editorial group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                />
              </div>
              <div className="self-start">
                <h3 className="max-w-[270px] mt-0 mb-[13px] text-[clamp(28px,2.6vw,42px)] max-[640px]:text-[36px] font-bold leading-[0.96] tracking-[-0.065em]">
                  {p.name}
                </h3>
                <p className="max-w-[330px] m-0 text-[#9da1a5] text-[12px] leading-[1.7]">
                  {p.desc}
                </p>
              </div>
              <div className="flex gap-[6px] flex-wrap">
                {p.stack.slice(0, 4).map((x) => (
                  <span
                    className="py-[8px] px-[12px] border border-white/[0.12] rounded-[20px] text-[#d0d2d4] font-mono text-[9px] tracking-[0.02em]"
                    key={x}
                  >
                    {x}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="py-[150px] px-[max(5vw,32px)] max-[640px]:py-[96px] max-[640px]:px-[24px] bg-[#090b0d] bg-[linear-gradient(rgba(255,255,255,0.047)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.047)_1px,transparent_1px)] bg-size-[40px_40px] max-[640px]:bg-size-[32px_32px] text-[#f3f2ee]">
        <header
          className="grid grid-cols-[1fr_2fr_1fr] max-[1000px]:grid-cols-[1fr_1.6fr] max-[640px]:block gap-[30px] items-end max-w-[1280px] mx-auto mb-[100px] max-[640px]:mb-[70px]"
          data-reveal
        >
          <span className="self-start text-gold font-mono text-[9px] tracking-[0.08em] uppercase max-[640px]:block max-[640px]:mb-[16px]" />
          <h2 className="m-0 text-[clamp(53px,6vw,94px)] max-[640px]:text-[58px] font-medium leading-[0.89] tracking-[-0.075em]">
            A connected
            <br />
            <em className="font-serif italic font-normal">toolkit.</em>
          </h2>
          <p className="m-0 max-w-[215px] text-[#9da1a5] text-[12px] leading-[1.72] max-[1000px]:col-start-2 max-[640px]:mt-[22px]">
            Technology choices made for the whole product—not just the visible
            layer.
          </p>
        </header>
        <div className="max-w-[1280px] mx-auto grid gap-[76px] max-[640px]:gap-[58px]">
          {domains.map(([number, title, items]) => (
            <section
              className="nth-[2]:delay-[100ms]"
              key={title}
              aria-labelledby={`skill-${number}`}
            >
              <header className="grid grid-cols-[1fr_2fr_1fr] max-[1000px]:grid-cols-[1fr_1.6fr] max-[640px]:flex max-[640px]:justify-between gap-[30px] items-baseline mb-[18px] max-[640px]:mb-[12px] pb-[14px] border-b border-white/[0.15]">
                <span className="m-0 text-[#8c9195] font-mono text-[9px] tracking-[0.08em] uppercase">
                  {number}
                </span>
                <h3
                  className="m-0 text-[18px] max-[640px]:text-[15px] font-medium tracking-[-0.04em]"
                  id={`skill-${number}`}
                >
                  {title}
                </h3>
                <p className="m-0 text-[#8c9195] font-mono text-[9px] tracking-[0.08em] uppercase text-right max-[1000px]:hidden">
                  {items.length} tools
                </p>
              </header>
              <div className="grid grid-cols-5 max-[1000px]:grid-cols-4 max-[640px]:grid-cols-2 gap-[14px] max-[640px]:gap-[9px]">
                {items.map((skill, index) => (
                  <article
                    className="group cursor-pointer relative aspect-[1/0.92] flex flex-col items-center justify-center gap-[17px] max-[640px]:gap-[12px] p-[18px] max-[640px]:p-[12px] border border-white/[0.17] rounded-[14px] max-[640px]:rounded-[12px] bg-[#17191b] text-center overflow-hidden transition-all duration-[450ms] ease-editorial hover:z-1 hover:-translate-y-[5px] hover:border-white/[0.42] hover:bg-[#202326] hover:shadow-[0_20px_38px_rgba(0,0,0,0.32)] after:content-[''] after:absolute after:inset-[8px] after:border after:border-white/[0.045] after:rounded-[9px] after:pointer-events-none"
                    key={skill}
                  >
                    <SkillLogo skill={skill} />
                    <strong className="relative z-1 max-w-[130px] text-[13px] max-[640px]:text-[11px] font-medium leading-[1.12] tracking-[-0.035em]">
                      {skill}
                    </strong>
                    <i className="absolute right-[13px] bottom-[11px] text-[#7e858a] font-mono text-[8px] not-italic">
                      0{index + 1}
                    </i>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section
        className="py-[150px] px-[max(5vw,32px)] max-[640px]:py-[96px] max-[640px]:px-[24px] bg-[#0c1015] text-paper"
        id="certifications"
      >
        <header
          className="grid grid-cols-[1fr_2fr_1fr] max-[1000px]:grid-cols-[1fr_1.6fr] max-[640px]:block gap-[30px] items-end max-w-[1280px] mx-auto mb-[72px] max-[640px]:mb-[45px]"
          data-reveal
        >
          <span className="self-start font-mono text-[9px] text-gold tracking-[0.08em] uppercase max-[640px]:block max-[640px]:mb-[16px]" />
          <h2 className="m-0 text-[clamp(53px,6vw,94px)] max-[640px]:text-[58px] font-bold leading-[0.89] tracking-[-0.075em]">
            Learning,
            <br />
            <em className="font-serif italic font-normal">documented.</em>
          </h2>
          <p className="max-w-[215px] m-0 text-muted text-[12px] leading-[1.7] max-[1000px]:col-start-2 max-[640px]:mt-[22px]">
            Certificates earned through applied coursework and continued
            practice.
          </p>
        </header>
        <div className="cursor-pointer grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[16px] max-w-[1280px] mx-auto">
          {certifications.map((certificate) => (
            <article
              className="group p-[11px] border border-line bg-[#11161c] transition-all duration-[450ms] ease-editorial hover:-translate-y-[5px] hover:border-white/[0.28] hover:shadow-[0_20px_44px_rgba(0,0,0,0.24)] nth-[2]:delay-[80ms] nth-[3]:delay-[160ms] last:max-[1000px]:col-span-full last:max-[1000px]:max-w-[calc(50%-8px)] last:max-[640px]:col-auto last:max-[640px]:max-w-none motion-reduce:transition-none"
              key={certificate.id}
            >
              <div className="overflow-hidden aspect-[1.414/1] bg-[#ede8da]">
                <Image
                  className="block w-full h-full object-cover transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.025]"
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  width={1080}
                  height={765}
                />
              </div>
              <div className="flex justify-between gap-[18px] pt-[16px] px-[5px] pb-[5px]">
                <div>
                  <span className="m-0 font-mono text-[8px] leading-[1.55] text-muted tracking-[0.045em] uppercase">
                    {certificate.issuer}
                  </span>
                  <h3 className="max-w-[225px] mt-[8px] mb-0 text-[14px] max-[640px]:text-[13px] leading-[1.15] font-medium tracking-[-0.035em]">
                    {certificate.title}
                  </h3>
                </div>
                <p className="m-0 font-mono text-[8px] leading-[1.55] text-muted tracking-[0.045em] uppercase text-right whitespace-nowrap">
                  {certificate.date}
                  <br />
                  ID {certificate.id}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        className="py-[140px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:block max-[800px]:py-[95px] max-[800px]:px-[24px] grid grid-cols-[minmax(280px,0.9fr)_minmax(0,1.1fr)] gap-[9vw] bg-[#e9edf1] text-[#15191e]"
        id="journey"
      >
        <aside className="sticky top-[130px] self-start min-h-[430px] flex flex-col items-start max-[800px]:static max-[800px]:min-h-0 max-[800px]:mb-[54px]">
          <span className="font-mono text-[9px] text-[#397bb8] tracking-[0.08em] uppercase">
            04 / Experience
          </span>
          <p className="mt-[62px] mb-[15px] text-[#4d91cc] font-mono text-[10px] tracking-[0.08em] max-[800px]:hidden">
            {chapters[activeExperience][0]}
          </p>
          <h2 className="max-w-[400px] m-0 text-[clamp(42px,4.1vw,67px)] max-[800px]:text-[57px] font-bold leading-[0.92] tracking-[-0.072em]">
            {chapters[activeExperience][1]}
          </h2>
          <p className="max-w-[400px] mt-[23px] mb-0 text-[#656b70] text-[14px] leading-[1.7] max-[800px]:hidden">
            {chapters[activeExperience][2]}
          </p>
          <div className="flex items-center gap-[10px] mt-[42px] text-[#64727b] font-mono text-[9px] max-[800px]:hidden">
            <span>{String(activeExperience + 1).padStart(2, "0")}</span>
            <i className="block w-[38px] h-px bg-[#4d91cc]" />
            <span>{String(chapters.length).padStart(2, "0")}</span>
          </div>
        </aside>
        <div className="border-t border-black/15">
          {chapters.map(([year, title, text], i) => (
            <article
              className={`min-h-[52vh] grid grid-cols-[100px_1fr_24px] content-center gap-[16px] py-[34px] border-b border-black/15 transition-all duration-[450ms] ease-editorial max-[800px]:min-h-0 max-[800px]:grid-cols-[77px_1fr] max-[800px]:gap-[12px] max-[800px]:py-[28px] max-[800px]:opacity-100 ${
                activeExperience === i
                  ? "opacity-100 translate-x-[7px] max-[800px]:translate-x-0"
                  : "opacity-35 max-[800px]:opacity-100"
              }`}
              data-experience-index={i}
              key={year}
            >
              <span className="text-[#397bb8] font-mono text-[10px] tracking-[0.05em]">
                {year}
              </span>
              <div>
                <h3 className="m-0 text-[clamp(28px,2.7vw,42px)] max-[800px]:text-[29px] font-bold leading-[0.98] tracking-[-0.06em]">
                  {title}
                </h3>
                <p className="max-w-[480px] mt-[16px] mb-0 text-[#656b70] text-[13px] max-[800px]:text-[12px] max-[800px]:mt-[12px] leading-[1.75]">
                  {text}
                </p>
              </div>
              <b className="text-[#397bb8] font-mono text-[10px] tracking-[0.05em] font-normal text-right max-[800px]:hidden">
                {String(i + 1).padStart(2, "0")}
              </b>
            </article>
          ))}
        </div>
      </section>
      <section
        className="relative grid grid-cols-[0.7fr_1.7fr] max-[800px]:grid-cols-1 gap-[8vw] max-[800px]:gap-[52px] items-center min-h-0 py-[150px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:py-[96px] max-[800px]:px-[24px] overflow-hidden bg-[#0c1015] text-paper before:content-[''] before:absolute before:left-[-11vw] before:bottom-[-18vw] before:w-[48vw] before:h-[48vw] max-[800px]:before:left-[-28vw] max-[800px]:before:bottom-[-34vw] max-[800px]:before:w-[115vw] max-[800px]:before:h-[115vw] before:bg-[radial-gradient(circle,rgba(90,166,232,0.46)_1.4px,transparent_1.7px)] before:bg-size-[18px_18px] before:mask-[radial-gradient(circle,black_0%,transparent_68%)] before:opacity-20 before:pointer-events-none"
        aria-labelledby="testimonials-title"
      >
        <div className="relative z-1">
          <span className="font-mono text-[9px] text-gold tracking-[0.08em] uppercase">
            05 / Testimonials
          </span>
          <h2
            className="mt-[19px] mb-0 text-[clamp(55px,6vw,94px)] max-[800px]:text-[62px] font-medium leading-[0.88] tracking-[-0.075em] text-paper"
            id="testimonials-title"
          >
            In their
            <br />
            <em className="font-serif italic font-normal">words.</em>
          </h2>
        </div>
        <div
          className="relative z-1 min-h-[330px] max-[800px]:min-h-[300px] flex flex-col justify-between pt-[30px] max-[800px]:pt-[24px] border-t border-line touch-pan-y cursor-grab active:cursor-grabbing"
          onPointerDown={(event) => setDragStart(event.clientX)}
          onPointerUp={(event) => finishTestimonialDrag(event.clientX)}
          onPointerCancel={() => setDragStart(null)}
        >
          <blockquote
            className="relative z-1 flex flex-col justify-between max-w-[780px] min-h-0 m-0 p-0 border-0 bg-transparent animate-[testimonial-enter_0.48s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none"
            key={testimonials[testimonialIndex].name}
          >
            <p className="m-0 text-[#e9edf1] text-[clamp(25px,3vw,44px)] max-[800px]:text-[28px] font-medium leading-[1.13] tracking-[-0.038em]">
              “{testimonials[testimonialIndex].quote}”
            </p>
            <footer className="mt-[25px] mb-0 text-[#9ec6e8] font-mono text-[10px] tracking-[0.04em]">
              {testimonials[testimonialIndex].name}
            </footer>
          </blockquote>
          <div className="flex items-center gap-[12px] mt-[42px] max-[800px]:mt-[34px]">
            <button
              type="button"
              className="grid place-items-center w-[38px] h-[38px] p-0 border border-white/[0.38] rounded-full bg-transparent text-paper cursor-pointer transition-all duration-300 ease-editorial hover:bg-paper hover:text-[#0c1015] hover:-translate-y-[2px] [&_svg]:rotate-180"
              onClick={() => showTestimonial(-1)}
              aria-label="Previous testimonial"
            >
              <Icon n="arrow" size={17} />
            </button>
            <span className="min-w-[58px] text-[#9ec6e8] font-mono text-[9px] tracking-[0.06em] text-center">
              {String(testimonialIndex + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="grid place-items-center w-[38px] h-[38px] p-0 border border-white/[0.38] rounded-full bg-transparent text-paper cursor-pointer transition-all duration-300 ease-editorial hover:bg-paper hover:text-[#0c1015] hover:-translate-y-[2px]"
              onClick={() => showTestimonial(1)}
              aria-label="Next testimonial"
            >
              <Icon n="arrow" size={17} />
            </button>
          </div>
        </div>
      </section>
      <section
        className="grid place-items-center py-[145px] px-[max(32px,calc((100vw-1280px)/2))] max-[640px]:py-[100px] max-[640px]:px-[24px] overflow-hidden bg-[#e9edf1] text-[#15191e]"
        aria-label="Triputra Harza creative index"
      >
        <header className="w-full max-w-[860px] grid justify-items-center gap-[13px] mx-auto mb-[64px] max-[640px]:mb-[44px] text-center">
          <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#397bb8]">
            06 / The signal
          </span>
          <p className="m-0 text-[#5f656b] text-[13px] max-[640px]:text-[10px]">
            Words that shape the work.
          </p>
        </header>
        <div
          className="relative grid justify-items-center gap-0 w-[min(920px,100%)] mx-auto font-mono text-[clamp(15px,1.82vw,24px)] leading-[1.92] tracking-[0.42em] text-center text-[rgba(20,27,33,0.34)] select-none max-[640px]:text-[clamp(10px,2.72vw,13px)] max-[640px]:leading-[2.04] max-[640px]:tracking-[0.27em] max-[640px]:scale-[1.03] max-[640px]:origin-left"
          aria-label="Animated word search"
        >
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            QWE
            <span className={`${wordMarkClass} [animation-delay:0s]`}>
              TRIPUTRAHARZA
            </span>
            PLATFORM
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            RAIVOICEAGENTBVCXZQPLKM
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            YOUTUB
            <span className={`${wordMarkClass} [animation-delay:-1.1s]`}>
              WEBBUILDER
            </span>
            NELQPLK
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            WERT
            <span className={`${wordMarkClass} [animation-delay:-2.2s]`}>
              VIBECODINGIDE
            </span>
            TYQW
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            AINEWS
            <span className={`${wordMarkClass} [animation-delay:-3.3s]`}>
              FULLSTACK
            </span>
            RMBHNMK
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            G
            <span className={`${wordMarkClass} [animation-delay:-4.4s]`}>
              PRODUCTCRAFT
            </span>
            FIRMBNMK
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            HCONTENT
            <span className={`${wordMarkClass} [animation-delay:-5.5s]`}>
              SYSTEMTHINKING
            </span>
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            JCONSULTINGBWCXZZLQWER
          </p>
          <p className="w-max max-w-full m-0 whitespace-nowrap overflow-hidden text-center">
            KSUPPORTAGENTMNBVCXQPL
          </p>
        </div>
        <p className="max-w-[900px] mt-[58px] mx-auto mb-0 max-[640px]:mt-[38px] text-center font-mono text-[9px] max-[640px]:text-[7px] tracking-[0.08em] uppercase text-[#747b80] leading-[1.8]">
          TRIPUTRAHARZA · WEBBUILDER · VIBECODINGIDE · FULLSTACK · PRODUCTCRAFT
          · SYSTEMTHINKING
        </p>
      </section>
      <section
        className="pt-[130px] pb-[160px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:px-[24px] bg-[linear-gradient(145deg,#111820,#090c11)]"
        id="contact"
        data-reveal
      >
        <div className="flex justify-between items-start max-[800px]:grid max-[800px]:gap-[18px]">
          <span className="font-mono text-[10px] text-gold uppercase tracking-[0.06em]">
            07 / Open channel
          </span>
          <p className="text-muted max-w-[260px] text-[12px] leading-[1.65] m-0">
            For ambitious web products, thoughtful collaborations, or a useful
            conversation.
          </p>
        </div>
        <h2 className="text-[clamp(55px,7.1vw,108px)] tracking-[-0.075em] leading-[0.83] mt-[65px] mb-[85px] max-[800px]:my-[45px] font-semibold">
          Let’s make the next
          <br />
          <em className="font-serif italic font-normal text-[1.02em] tracking-[-0.08em]">
            thing matter.
          </em>
        </h2>
        <div className="grid grid-cols-[1.4fr_1fr_0.65fr] max-[800px]:grid-cols-1 border-t border-line">
          <a
            href="mailto:trahmadisyawal@gmail.com"
            className="py-[29px] px-0 min-h-[205px] grid content-between border-r border-line max-[800px]:border-r-0 max-[800px]:border-b relative transition-all duration-[350ms] ease-editorial hover:-translate-y-[2px] motion-reduce:transition-none [&_svg]:absolute [&_svg]:right-[25px] [&_svg]:bottom-[28px] [&_svg]:text-gold"
          >
            <span className="font-mono text-[9px] text-gold uppercase">
              Direct line
            </span>
            <strong className="text-[25px] leading-[1.15] tracking-[-0.05em] font-bold">
              trahmadisyawal
              <br />
              @gmail.com
            </strong>
            <Icon n="arrow" />
          </a>
          <div className="p-[27px] border-r border-line max-[800px]:border-r-0 max-[800px]:border-b">
            <p className="text-[11px] mt-0 mb-[18px] grid gap-[4px]">
              <span className="font-mono text-[9px] text-gold uppercase">
                Location
              </span>
              Palu, Sulawesi Tengah, Indonesia
            </p>
            <p className="text-[11px] mt-0 mb-[18px] grid gap-[4px]">
              <span className="font-mono text-[9px] text-gold uppercase">
                Timezone
              </span>
              WITA / UTC+8
            </p>
            <p className="text-[11px] mt-0 mb-[18px] grid gap-[4px]">
              <span className="font-mono text-[9px] text-gold uppercase">
                Availability
              </span>
              Open for meaningful work
            </p>
          </div>
          <div className="grid max-[800px]:grid-cols-2">
            <a
              className="py-[28px] px-[20px] border-b border-line text-[11px] flex gap-[9px] items-center transition-all duration-[350ms] ease-editorial hover:text-gold hover:translate-x-[4px] motion-reduce:transition-none"
              href="https://github.com/THRG1170"
              target="_blank"
              rel="noreferrer"
            >
              <Icon n="github" /> GitHub
            </a>
            <a
              className="py-[28px] px-[20px] border-b border-line text-[11px] flex gap-[9px] items-center transition-all duration-[350ms] ease-editorial hover:text-gold hover:translate-x-[4px] motion-reduce:transition-none"
              href="https://x.com/triputraharza"
              target="_blank"
              rel="noreferrer"
            >
              <Icon n="x" /> X / Twitter
            </a>
          </div>
        </div>
      </section>
      <footer className="min-h-[90px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:py-[22px] max-[800px]:px-[24px] max-[800px]:gap-[10px] max-[800px]:flex-wrap flex items-center justify-between font-mono text-[9px] text-muted">
        <a
          href="#intro"
          onClick={() => go("intro")}
          className="flex items-center gap-[8px] font-mono text-[11px]"
        >
          <Image
            className="w-[24px] h-[24px] object-cover rounded-[7px]"
            src="/icon.jpg"
            alt="Triputra Harza"
            width={24}
            height={24}
            priority
          />
          <span>TH</span>
        </a>
        <span>© 2025 Triputra Harza</span>
        <span>Made with care / no shortcuts</span>
      </footer>
    </main>
  )
}
