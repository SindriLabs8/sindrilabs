"use client"

import DirectionAwareSelection from "@/components/direction-aware-selection"
import Icon from "@/components/icon"
import { testimonials } from "@/constants/testimonials"
import { useState } from "react"

export default function TestimonialsSection() {
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [dragStart, setDragStart] = useState<number | null>(null)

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
          <em className="font-serif italic font-normal">
            <DirectionAwareSelection
              className="font-[inherit] leading-[inherit] tracking-[inherit]"
              color="#5aa6e8"
            >
              words.
            </DirectionAwareSelection>
          </em>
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
  )
}
