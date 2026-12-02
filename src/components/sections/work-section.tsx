import Icon from "@/components/icon"
import { projects } from "@/constants/projects"

const toneHoverClasses: Record<string, string> = {
  violet: "hover:bg-[#191828]",
  blue: "hover:bg-[#111e2a]",
  amber: "hover:bg-[#211b13]",
  mint: "hover:bg-[#10211f]",
}

export default function WorkSection() {
  return (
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
  )
}
