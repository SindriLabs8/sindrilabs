import DirectionAwareSelection from "@/components/direction-aware-selection";
import Icon from "@/components/icon";

export default function ContactSection() {
  return (
    <section
      className="pt-[130px] pb-[160px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:px-[24px] bg-[linear-gradient(145deg,#111820,#090c11)]"
      id="contact"
      data-reveal
    >
      <div className="flex justify-between items-start max-[800px]:grid max-[800px]:gap-[18px]">
        <span className="font-mono text-[10px] text-gold uppercase tracking-[0.06em]">
          07 / Open channel
        </span>
        <p className="text-muted max-w-[260px] text-[12px] leading-[1.65] m-0">
          For ambitious web products, thoughtful collaborations, or a useful
          conversation.
        </p>
      </div>
      <h2 className="text-[clamp(55px,7.1vw,108px)] tracking-[-0.075em] leading-[0.83] mt-[65px] mb-[85px] max-[800px]:my-[45px] font-semibold">
        Let’s{" "}
        <DirectionAwareSelection
          className="font-[inherit] leading-[inherit] tracking-[inherit]"
          color="#5aa6e8"
        >
          make
        </DirectionAwareSelection>{" "}
        the next
        <br />
        <em className="font-serif italic font-normal text-[1.02em] tracking-[-0.08em]">
          thing matter.
        </em>
      </h2>
      <div className="grid grid-cols-[1.4fr_1fr_0.65fr] max-[800px]:grid-cols-1 border-t border-line">
        <a
          href="mailto:trahmadisyawal@gmail.com"
          className="py-[29px] px-0 min-h-[205px] grid content-between border-r border-line max-[800px]:border-r-0 max-[800px]:border-b relative transition-all duration-[350ms] ease-editorial hover:-translate-y-[2px] motion-reduce:transition-none [&_svg]:absolute [&_svg]:right-[25px] [&_svg]:bottom-[28px] [&_svg]:text-gold"
        >
          <span className="font-mono text-[9px] text-gold uppercase">
            Direct line
          </span>
          <strong className="text-[25px] leading-[1.15] tracking-[-0.05em] font-bold">
            trahmadisyawal
            <br />
            @gmail.com
          </strong>
          <Icon n="arrow" />
        </a>
        <div className="p-[27px] border-r border-line max-[800px]:border-r-0 max-[800px]:border-b">
          <p className="text-[11px] mt-0 mb-[18px] grid gap-[4px]">
            <span className="font-mono text-[9px] text-gold uppercase">
              Location
            </span>
            Palu, Sulawesi Tengah, Indonesia
          </p>
          <p className="text-[11px] mt-0 mb-[18px] grid gap-[4px]">
            <span className="font-mono text-[9px] text-gold uppercase">
              Timezone
            </span>
            WITA / UTC+8
          </p>
          <p className="text-[11px] mt-0 mb-[18px] grid gap-[4px]">
            <span className="font-mono text-[9px] text-gold uppercase">
              Availability
            </span>
            Open for meaningful work
          </p>
        </div>
        <div className="grid max-[800px]:grid-cols-2">
          <a
            className="py-[28px] px-[20px] border-b border-line text-[11px] flex gap-[9px] items-center transition-all duration-[350ms] ease-editorial hover:text-gold hover:translate-x-[4px] motion-reduce:transition-none"
            href="https://github.com/SindriLabs8"
            target="_blank"
            rel="noreferrer"
          >
            <Icon n="github" /> GitHub
          </a>
          <a
            className="py-[28px] px-[20px] border-b border-line text-[11px] flex gap-[9px] items-center transition-all duration-[350ms] ease-editorial hover:text-gold hover:translate-x-[4px] motion-reduce:transition-none"
            href="https://x.com/triputraharza"
            target="_blank"
            rel="noreferrer"
          >
            <Icon n="x" /> X / Twitter
          </a>
        </div>
      </div>
    </section>
  );
}
