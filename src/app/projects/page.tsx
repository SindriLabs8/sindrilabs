import ProjectCard from "@/components/project-card";
import { projects } from "@/constants/projects";
import { EncryptedText } from "@/components/ui/encrypted-text";
import Link from "next/link";

export default function ProjectsPage() {
  return (
    <main className="min-h-[100dvh] py-[clamp(104px,12vw,140px)] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:py-[112px] max-[800px]:px-[24px] max-[380px]:px-[20px] bg-[#090c10] bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[40px_40px] text-paper">
      <header
        className="max-w-[800px] mb-[clamp(48px,8vw,72px)]"
        data-reveal
      >
        <Link
          href="/"
          className="inline-block mb-[28px] font-mono text-[10px] tracking-[0.08em] uppercase text-gold no-underline"
        >
          <EncryptedText text="← Back home" waitForIntro />
        </Link>
        <h1 className="m-0 text-[clamp(58px,8vw,116px)] max-[640px]:text-[clamp(44px,11vw,58px)] font-bold leading-[0.9] tracking-[-0.08em]">
          <EncryptedText text="All the" waitForIntro />
          <br />
          <em className="font-serif font-normal italic">
            <EncryptedText text="work." waitForIntro />
          </em>
        </h1>{" "}
        <p className="m-0 mt-[18px] font-mono text-[10px] tracking-[0.08em] uppercase text-gold">
          <EncryptedText text="Project archive" waitForIntro />
        </p>
      </header>
      <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[14px]">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            className={
              projects.length % 2 === 1 && index === projects.length - 1
                ? "max-[1000px]:col-span-2 max-[1000px]:w-1/2 max-[1000px]:justify-self-center max-[640px]:col-span-1 max-[640px]:w-full"
                : undefined
            }
          />
        ))}
      </div>
    </main>
  );
}
