import DirectionAwareSelection from "@/components/direction-aware-selection"
import { FollowerPointerCard } from "@/components/ui/following-pointer"
import { domains } from "@/constants/domains"
import { cn } from "@/lib/utils"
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

export default function SkillsSection() {
  return (
    <section
      className="py-[clamp(88px,12vw,150px)] px-[clamp(20px,5vw,64px)] bg-[#090b0d] bg-[linear-gradient(rgba(255,255,255,0.047)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.047)_1px,transparent_1px)] bg-size-[40px_40px] max-[640px]:bg-size-[32px_32px] text-[#f3f2ee]"
      id="thinking"
    >
      <header
        className="grid grid-cols-[minmax(0,1.3fr)_minmax(220px,0.7fr)] max-[640px]:grid-cols-1 gap-[clamp(24px,5vw,64px)] items-end max-w-[1280px] mx-auto mb-[clamp(52px,8vw,100px)]"
        data-reveal
      >
        <h2 className="m-0 text-[clamp(48px,6vw,94px)] max-[640px]:text-[clamp(42px,11vw,58px)] font-medium leading-[0.94] tracking-[-0.075em]">
          A connected
          <br />
          <em className="font-serif italic font-normal">
            <DirectionAwareSelection
              className="font-[inherit] leading-[inherit] tracking-[inherit]"
              color="#3c7fb7"
            >
              toolkit.
            </DirectionAwareSelection>
          </em>
        </h2>
        <p className="m-0 max-w-[32ch] justify-self-end text-[#9da1a5] text-[12px] leading-[1.72] max-[640px]:mt-[-8px] max-[640px]:justify-self-start">
          Technology choices made for the whole product, not just its visible
          layer.
        </p>
      </header>
      <div className="max-w-[1280px] mx-auto grid gap-[clamp(44px,7vw,76px)]">
        {domains.map(([number, title, items]) => (
          <section
            className="nth-[2]:delay-[100ms]"
            key={title}
            aria-labelledby={`skill-${number}`}
          >
            <header className="flex items-baseline gap-4 mb-[18px] pb-[14px] border-b border-white/[0.15] max-[640px]:mb-[12px] max-[640px]:gap-3">
              <span className="w-8 shrink-0 text-[#8c9195] font-mono text-[9px] tracking-[0.08em] uppercase">
                {number}
              </span>
              <h3
                className="m-0 min-w-0 text-[18px] max-[640px]:text-[15px] font-medium tracking-[-0.04em]"
                id={`skill-${number}`}
              >
                {title}
              </h3>
              <p className="m-0 ml-auto shrink-0 text-[#8c9195] font-mono text-[9px] tracking-[0.08em] uppercase text-right max-[1000px]:hidden">
                {items.length} tools
              </p>
            </header>
            <div className="grid grid-cols-5 max-[1000px]:grid-cols-4 max-[640px]:grid-cols-2 max-[380px]:grid-cols-1 gap-3 max-[640px]:gap-2.5">
              {items.map((skill, index) => (
                <FollowerPointerCard
                  key={skill}
                  title="SindriLabs8"
                  className={cn(
                    "min-w-0",
                    items.length % 4 === 1 &&
                      index === items.length - 1 &&
                      "min-[641px]:max-[1000px]:col-span-2 min-[641px]:max-[1000px]:col-start-2 min-[641px]:max-[1000px]:w-1/2 min-[641px]:max-[1000px]:justify-self-center",
                    items.length % 4 === 2 &&
                      index === items.length - 2 &&
                      "min-[641px]:max-[1000px]:col-start-2",
                    items.length % 2 === 1 &&
                      index === items.length - 1 &&
                      "max-[640px]:col-start-2 max-[380px]:col-start-1",
                  )}
                >
                  <article className="group cursor-none relative flex min-h-[142px] flex-col items-center justify-center gap-[17px] p-[18px] max-[640px]:min-h-[126px] max-[640px]:gap-[10px] max-[640px]:p-[12px] border border-white/[0.17] rounded-[14px] max-[640px]:rounded-[12px] bg-[#17191b] text-center overflow-hidden transition-all duration-[450ms] ease-editorial hover:z-1 hover:-translate-y-[5px] hover:border-white/[0.42] hover:bg-[#202326] hover:shadow-[0_20px_38px_rgba(0,0,0,0.32)] after:content-[''] after:absolute after:inset-[8px] after:border after:border-white/[0.045] after:rounded-[9px] after:pointer-events-none">
                    <SkillLogo skill={skill} />
                    <strong className="relative z-1 max-w-[130px] text-[13px] max-[640px]:text-[12px] font-medium leading-[1.18] tracking-[-0.035em]">
                      {skill}
                    </strong>
                    <i className="absolute right-[13px] bottom-[11px] text-[#7e858a] font-mono text-[8px] not-italic">
                      {(index + 1).toString().padStart(2, "0")}
                    </i>
                  </article>
                </FollowerPointerCard>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
