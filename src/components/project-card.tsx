import Icon from "@/components/icon"
import { FollowerPointerCard } from "@/components/ui/following-pointer"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  className?: string
  project: {
    name: string
    type: string
    desc: string
    stack: string[]
    url: string
    tone: string
  }
  index: number
}

const toneHoverClasses: Record<string, string> = {
  violet: "hover:bg-[#191828]",
  blue: "hover:bg-[#111e2a]",
  amber: "hover:bg-[#211b13]",
  mint: "hover:bg-[#10211f]",
}

export default function ProjectCard({
  project,
  index,
  className,
}: ProjectCardProps) {
  return (
    <FollowerPointerCard
      title="SindriLabs8"
      className={cn("h-full min-w-0", className)}
    >
      <a
        data-reveal
        className={`group cursor-none flex h-full w-full min-h-[350px] min-w-0 flex-col justify-between gap-[36px] p-[22px] max-[640px]:min-h-[292px] max-[640px]:gap-[26px] max-[640px]:p-[18px] border border-white/[0.13] rounded-[14px] bg-[#141619] text-paper no-underline transition-all duration-[450ms] ease-editorial hover:-translate-y-[5px] hover:border-white/[0.29] hover:shadow-[0_20px_44px_rgba(0,0,0,0.26)] nth-[2]:delay-[80ms] nth-[3]:delay-[160ms] nth-[4]:delay-[50ms] nth-[5]:delay-[130ms] nth-[6]:delay-[210ms] motion-reduce:transition-none ${
          toneHoverClasses[project.tone] ?? "hover:bg-[#1a1d21]"
        }`}
        href={project.url}
        rel="noreferrer"
        aria-label={`Open ${project.name}`}
      >
        <div className="grid grid-cols-[auto_1fr_auto] gap-[12px] items-start text-[#92979b] font-mono text-[9px] leading-[1.35] tracking-[0.065em] uppercase">
          <span>{(index + 1).toString().padStart(2, "0")}</span>
          <span className="max-w-[130px]">{project.type}</span>
          <Icon
            n="external"
            size={15}
            className="text-gold transition-transform duration-[400ms] ease-editorial group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
          />
        </div>
        <div className="self-start">
          <h3 className="max-w-[270px] mt-0 mb-[13px] text-[clamp(28px,2.6vw,42px)] max-[640px]:text-[clamp(29px,9vw,36px)] font-bold leading-[0.96] tracking-[-0.065em]">
            {project.name}
          </h3>
          <p className="max-w-[330px] m-0 text-[#9da1a5] text-[12px] leading-[1.7]">
            {project.desc}
          </p>
        </div>
        <div className="flex gap-[6px] flex-wrap">
          {project.stack.slice(0, 4).map((item) => (
            <span
              className="py-[8px] px-[12px] border border-white/[0.12] rounded-[20px] text-[#d0d2d4] font-mono text-[9px] tracking-[0.02em]"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </a>
    </FollowerPointerCard>
  )
}
