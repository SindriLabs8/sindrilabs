import type { ReactNode } from "react"

export type IconName =
  | "arrow"
  | "github"
  | "mail"
  | "x"
  | "external"
  | "plus"

const paths: Record<IconName, ReactNode> = {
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

export default function Icon({
  n,
  size = 17,
  className,
}: {
  n: IconName
  size?: number
  className?: string
}) {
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
      aria-hidden="true"
    >
      {paths[n]}
    </svg>
  )
}
