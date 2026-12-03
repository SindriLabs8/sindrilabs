import DirectionAwareSelection from "@/components/direction-aware-selection"
import ProjectCard from "@/components/project-card"
import { projects } from "@/constants/projects"
import { EncryptedText } from "@/components/ui/encrypted-text"
import Link from "next/link"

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
          <DirectionAwareSelection
            className="font-[inherit] leading-[inherit] tracking-[inherit]"
            color="#3c7fb7"
          >
            <EncryptedText text="Projects" waitForIntro />
          </DirectionAwareSelection>{" "}
          <EncryptedText text="with" waitForIntro />
          <br />
          <em className="font-serif italic font-normal text-[1.02em] tracking-[-0.08em]">
            <EncryptedText text="a point of view." waitForIntro />
          </em>
        </h2>
        <p className="text-muted text-[12px] leading-[1.65] max-w-[220px] max-[800px]:m-0">
          <EncryptedText
            text="Six products, each shaped around a distinct user need and a real technical system."
            waitForIntro
          />
        </p>
      </header>
      <div className="flex justify-between items-center mb-[18px] max-[640px]:mb-[12px] text-muted font-mono text-[9px] tracking-[0.08em] uppercase">
        <span>
          <EncryptedText text="Selected projects" waitForIntro />
        </span>
        <span>
          <EncryptedText
            text={`${projects.length.toString().padStart(2, "0")} in the archive`}
            waitForIntro
          />
        </span>
      </div>
      <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[14px]">
        {projects.slice(0, 3).map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
      <div className="mt-[32px] flex justify-center">
        <Link
          href="/projects"
          className="border border-line rounded-full px-[16px] py-[11px] font-mono text-[10px] text-paper no-underline transition-all duration-250 ease-editorial hover:bg-paper hover:text-ink"
        >
          <EncryptedText text="View all projects →" waitForIntro />
        </Link>
      </div>
    </section>
  )
}
