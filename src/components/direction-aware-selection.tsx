"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type Direction = "top" | "right" | "bottom" | "left"

type DirectionAwareSelectionProps = {
  children: ReactNode
  className?: string
  color: string
  logo?: ReactNode
  size?: number
}

type Dimensions = {
  width: number
  height: number
}

function getDirection(
  event: React.PointerEvent<HTMLSpanElement>,
): Direction {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - bounds.left - bounds.width / 2
  const y = event.clientY - bounds.top - bounds.height / 2
  const angle = (Math.atan2(y, x) * 180) / Math.PI

  if (angle >= -45 && angle < 45) return "right"
  if (angle >= 45 && angle < 135) return "bottom"
  if (angle >= -135 && angle < -45) return "top"
  return "left"
}

function ResizeHandle({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute w-[3px] h-[3px] border border-[#3c7fb7] bg-[#efeee9] ${className}`}
    />
  )
}

export default function DirectionAwareSelection({
  children,
  className = "",
  color,
  logo,
  size,
}: DirectionAwareSelectionProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [measuredSize, setMeasuredSize] = useState<Dimensions>({
    width: 0,
    height: 0,
  })
  const [direction, setDirection] = useState<Direction>("left")

  useEffect(() => {
    if (!ref.current) return

    const observer = new ResizeObserver(([entry]) => {
      setMeasuredSize({
        width: Math.round(entry.contentRect.width),
        height: Math.round(entry.contentRect.height),
      })
    })

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const componentStyle = size
    ? ({ fontSize: `${size}px` } as const)
    : undefined

  return (
    <span
      ref={ref}
      className={`group/selection relative isolate inline-block align-baseline cursor-crosshair whitespace-nowrap outline-none focus-visible:ring-1 focus-visible:ring-[#3c7fb7] ${className}`}
      style={componentStyle}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setDirection(getDirection(event))
      }}
      tabIndex={0}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute z-0 -inset-x-[0.18em] -inset-y-[0.16em] border border-[#3c7fb7] opacity-0 transition-opacity duration-150 ease-editorial group-hover/selection:opacity-100 group-focus-visible/selection:opacity-100 motion-reduce:transition-none"
      >
        <ResizeHandle className="-top-[2px] -left-[2px]" />
        <ResizeHandle className="-top-[2px] -right-[2px]" />
        <ResizeHandle className="-bottom-[2px] -left-[2px]" />
        <ResizeHandle className="-right-[2px] -bottom-[2px]" />
        <span className="absolute -top-[32px] left-0 whitespace-nowrap bg-[#3c7fb7] px-[7px] py-[5px] font-mono! text-[11px]! font-normal! leading-none! tracking-[0.06em]! text-[#efeee9]! opacity-0 transition-opacity duration-150 group-hover/selection:opacity-100 group-focus-visible/selection:opacity-100 motion-reduce:transition-none">
          {measuredSize.width} × {measuredSize.height} PX
        </span>
      </span>
      <span
        className={`relative z-1 inline-flex items-center align-baseline leading-[inherit] ${
          logo ? "gap-[0.22em]" : "gap-0"
        }`}
      >
        {logo && (
          <span className="relative -top-[0.02em] grid place-items-center w-[0.9em] h-[0.9em] overflow-hidden shrink-0 leading-none">
            <span className="grid place-items-center w-full h-full text-[#535353]">
              {logo}
            </span>
            <span
              aria-hidden="true"
              className={`absolute inset-0 grid place-items-center opacity-0 transition-[opacity,translate] duration-300 ease-editorial group-hover/selection:opacity-100 group-focus-visible/selection:opacity-100 motion-reduce:transition-none ${
                direction === "top"
                  ? "translate-y-[-100%] group-hover/selection:translate-y-0 group-focus-visible/selection:translate-y-0"
                  : direction === "right"
                    ? "translate-x-full group-hover/selection:translate-x-0 group-focus-visible/selection:translate-x-0"
                    : direction === "bottom"
                      ? "translate-y-full group-hover/selection:translate-y-0 group-focus-visible/selection:translate-y-0"
                      : "-translate-x-full group-hover/selection:translate-x-0 group-focus-visible/selection:translate-x-0"
              }`}
              style={{ color }}
            >
              {logo}
            </span>
          </span>
        )}
        {children}
      </span>
    </span>
  )
}
