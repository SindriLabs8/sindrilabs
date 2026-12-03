import DirectionAwareSelection from "@/components/direction-aware-selection"
import { FollowerPointerCard } from "@/components/ui/following-pointer"
import { domains } from "@/constants/domains"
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
      className="py-[150px] px-[max(5vw,32px)] max-[640px]:py-[96px] max-[640px]:px-[24px] bg-[#090b0d] bg-[linear-gradient(rgba(255,255,255,0.047)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.047)_1px,transparent_1px)] bg-size-[40px_40px] max-[640px]:bg-size-[32px_32px] text-[#f3f2ee]"
      id="thinking"
    >
      <header
        className="grid grid-cols-[1fr_2fr_1fr] max-[1000px]:grid-cols-[1fr_1.6fr] max-[640px]:block gap-[30px] items-end max-w-[1280px] mx-auto mb-[100px] max-[640px]:mb-[70px]"
        data-reveal
      >
        <span className="self-start text-gold font-mono text-[9px] tracking-[0.08em] uppercase max-[640px]:block max-[640px]:mb-[16px]" />
        <h2 className="m-0 text-[clamp(53px,6vw,94px)] max-[640px]:text-[58px] font-medium leading-[0.89] tracking-[-0.075em]">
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
                <FollowerPointerCard key={skill} title="SindriLabs8">
                  <article className="group cursor-none relative aspect-[1/0.92] flex flex-col items-center justify-center gap-[17px] max-[640px]:gap-[12px] p-[18px] max-[640px]:p-[12px] border border-white/[0.17] rounded-[14px] max-[640px]:rounded-[12px] bg-[#17191b] text-center overflow-hidden transition-all duration-[450ms] ease-editorial hover:z-1 hover:-translate-y-[5px] hover:border-white/[0.42] hover:bg-[#202326] hover:shadow-[0_20px_38px_rgba(0,0,0,0.32)] after:content-[''] after:absolute after:inset-[8px] after:border after:border-white/[0.045] after:rounded-[9px] after:pointer-events-none">
                    <SkillLogo skill={skill} />
                    <strong className="relative z-1 max-w-[130px] text-[13px] max-[640px]:text-[11px] font-medium leading-[1.12] tracking-[-0.035em]">
                      {skill}
                    </strong>
                    <i className="absolute right-[13px] bottom-[11px] text-[#7e858a] font-mono text-[8px] not-italic">
                      0{index + 1}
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
