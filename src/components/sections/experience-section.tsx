"use client"

import { chapters } from "@/constants/chapters"
import { useEffect, useState } from "react"

export default function ExperienceSection() {
  const [activeExperience, setActiveExperience] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveExperience(
              Number((entry.target as HTMLElement).dataset.experienceIndex),
            )
          }
        }),
      { threshold: 0.55 },
    )

    document
      .querySelectorAll<HTMLElement>("[data-experience-index]")
      .forEach((step) => observer.observe(step))

    return () => observer.disconnect()
  }, [])

  return (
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
  )
}
