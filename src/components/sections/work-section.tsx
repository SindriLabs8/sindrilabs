import DirectionAwareSelection from "@/components/direction-aware-selection"
import ProjectCard from "@/components/project-card"
import { projects } from "@/constants/projects"
import { EncryptedText } from "@/components/ui/encrypted-text"
import Link from "next/link"

export default function WorkSection() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <section
      className="py-[clamp(88px,12vw,160px)] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:px-[24px] max-[380px]:px-[20px] bg-[#090c10] bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[40px_40px]"
      id="work"
    >
      <header
        className="grid grid-cols-[minmax(0,1.3fr)_minmax(220px,0.7fr)] max-[800px]:grid-cols-1 items-end gap-[clamp(18px,3vw,32px)] mb-[clamp(50px,8vw,102px)]"
        data-reveal
      >
        <h2 className="m-0 text-[clamp(48px,6vw,92px)] max-[800px]:text-[clamp(42px,8vw,60px)] tracking-[-0.075em] leading-[0.94] font-semibold">
          <DirectionAwareSelection
            className="font-[inherit] leading-[inherit] tracking-[inherit]"
            color="#3c7fb7"
          >
            <EncryptedText text="Projects" waitForIntro />
          </DirectionAwareSelection>{" "}
          <EncryptedText text="with" waitForIntro />
          <br />
          <em className="font-serif italic font-normal text-[1.02em] leading-[1.1] tracking-[-0.08em] pb-1">
            <EncryptedText text="a point of view." waitForIntro />
          </em>
        </h2>
        <p className="m-0 max-w-[32ch] justify-self-end text-muted text-[12px] leading-[1.65] max-[800px]:justify-self-start">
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
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            className={
              index === featuredProjects.length - 1
                ? "max-[1000px]:col-span-2 max-[1000px]:w-1/2 max-[1000px]:justify-self-center max-[640px]:col-span-1 max-[640px]:w-full"
                : undefined
            }
          />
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
