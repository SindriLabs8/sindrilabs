import DirectionAwareSelection from "@/components/direction-aware-selection";
import Icon from "@/components/icon";
import ScrollButton from "@/components/scroll-button";
import { EncryptedText } from "@/components/ui/encrypted-text";
import Image from "next/image";
import { FaLaravel, FaNodeJs, FaReact } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section
      className="relative block min-h-svh p-0 bg-[#efeee9] text-[#0c0d0f] max-[800px]:min-h-0 max-[800px]:px-[12px] max-[800px]:pb-[12px] max-[800px]:bg-[#0c0d0f]"
      id="intro"
    >
      <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)] min-h-svh border-b border-[#111] max-[800px]:grid-cols-1 max-[800px]:min-h-0 max-[800px]:border max-[800px]:border-[#111]">
        <div
          className="relative flex flex-col items-start justify-center bg-[#efeee9] pt-[clamp(116px,13vh,160px)] px-[clamp(34px,5vw,78px)] pb-[55px] max-[800px]:min-h-[500px] max-[800px]:pt-[114px] max-[800px]:px-[22px] max-[800px]:pb-[76px]"
          data-reveal
        >
          <p className="m-0 font-mono text-[10px] tracking-[0.065em] uppercase absolute top-[98px] left-[clamp(34px,5vw,78px)] text-[#555] max-[800px]:top-[87px] max-[800px]:left-[22px] max-[800px]:text-[8px]">
            <EncryptedText
              text="Triputra Harza / Full-stack engineer"
              waitForIntro
            />
          </p>
          <h1 className="max-w-[780px] m-0 text-[#050505] text-[clamp(76px,8.9vw,146px)] font-bold leading-[0.73] tracking-[-0.103em] max-[800px]:text-[clamp(52px,14vw,78px)] max-[800px]:leading-[0.8] max-[800px]:tracking-[-0.09em]">
            <DirectionAwareSelection
              className="font-[inherit] leading-[inherit] tracking-[inherit]"
              color="#3c7fb7"
            >
              <EncryptedText text="Software" waitForIntro />
            </DirectionAwareSelection>
            <br />
            <DirectionAwareSelection
              className="font-[inherit] leading-[inherit] tracking-[inherit]"
              color="#3c7fb7"
            >
              <EncryptedText text="built" waitForIntro />
            </DirectionAwareSelection>{" "}
            <EncryptedText text="to feel" waitForIntro />
            <br />
            <em className="font-serif italic font-normal tracking-[-0.12em]">
              <EncryptedText text="inevitable." waitForIntro />
            </em>
          </h1>
          <p className="max-w-[500px] mt-[42px] mb-0 text-[#343434] font-mono text-[15px] leading-[1.65] tracking-[-0.035em] max-[800px]:max-w-[360px] max-[800px]:mt-[27px] max-[800px]:text-[12px] max-[800px]:leading-[1.75]">
            <EncryptedText
              text="I design and build modern web products with"
              waitForIntro
            />{" "}
            <DirectionAwareSelection
              color="#61dafb"
              logo={<FaReact size={15} />}
              size={15}
            >
              <EncryptedText text="React" waitForIntro />
            </DirectionAwareSelection>{" "}
            <DirectionAwareSelection
              color="#7cc74c"
              logo={<FaNodeJs size={15} />}
              size={15}
            >
              <EncryptedText text="Node.js" waitForIntro />
            </DirectionAwareSelection>{" "}
            <EncryptedText text="and" waitForIntro />{" "}
            <DirectionAwareSelection
              color="#ff2d20"
              logo={<FaLaravel size={15} />}
              size={15}
            >
              <EncryptedText text="Laravel" waitForIntro />
            </DirectionAwareSelection>{" "}
            <EncryptedText
              text="with considered interfaces that meet durable engineering."
              waitForIntro
            />
          </p>
          <div className="flex items-center gap-[18px] mt-[25px] max-[800px]:gap-[15px] max-[800px]:mt-[20px] max-[800px]:flex-wrap">
            <ScrollButton
              targetId="work"
              className="group flex items-center gap-[10px] py-[13px] px-[14px] border border-[#0c0d0f] bg-[#0c0d0f] text-[#efeee9] font-mono text-[11px] font-semibold max-[800px]:text-[10px] cursor-pointer transition-all duration-300 ease-editorial hover:bg-[#3c7fb7] motion-reduce:transition-none"
            >
              <EncryptedText text="View selected work" waitForIntro />{" "}
              <span className="transition-transform duration-300 ease-editorial group-hover:translate-x-[3px]">
                <Icon n="arrow" />
              </span>
            </ScrollButton>
            <a
              className="flex items-center gap-[10px] border-0 border-b border-[#0c0d0f] bg-transparent text-[#0c0d0f] font-mono text-[11px] font-semibold max-[800px]:text-[10px] py-[13px] px-0 cursor-pointer transition-all duration-300 ease-editorial hover:translate-x-[4px] motion-reduce:transition-none"
              href="mailto:trahmadisyawal@gmail.com"
            >
              <EncryptedText text="Start a conversation" waitForIntro />{" "}
              <Icon n="mail" />
            </a>
          </div>
          <p className="m-0 font-mono text-[10px] tracking-[0.065em] uppercase absolute bottom-[34px] left-[clamp(34px,5vw,78px)] text-[#666] max-[800px]:bottom-[27px] max-[800px]:left-[22px] max-[800px]:text-[8px]">
            <EncryptedText text="01 / Introduction" waitForIntro />
          </p>
        </div>
        <figure
          className="group relative top-auto right-auto bottom-auto z-1 w-full h-full min-h-svh m-0 overflow-hidden rounded-none bg-[#272521] shadow-none max-[800px]:min-h-0 max-[800px]:aspect-[1/0.98] max-[800px]:h-auto"
          data-reveal
        >
          <Image
            className="block w-full h-full rounded-none object-cover object-center max-[800px]:object-[center_39%] grayscale contrast-105 transition-all duration-[550ms] ease-editorial group-hover:grayscale-0 group-hover:saturate-110 group-hover:contrast-[1.02] group-hover:scale-[1.025] mask-[linear-gradient(to_bottom,#000_0%,#000_77%,rgba(0,0,0,0.78)_88%,transparent_100%)] max-[800px]:mask-[linear-gradient(to_bottom,#000_0%,#000_72%,rgba(0,0,0,0.7)_89%,transparent_100%)]"
            src="/triputra-harza-portrait.jpeg"
            alt="Portrait of Triputra Harza"
            width={900}
            height={900}
            priority
          />
        </figure>
      </div>
    </section>
  );
}
