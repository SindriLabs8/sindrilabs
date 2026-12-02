import { certifications } from "@/constants/certification"
import Image from "next/image"

export default function CertificationsSection() {
  return (
    <section
      className="py-[150px] px-[max(5vw,32px)] max-[640px]:py-[96px] max-[640px]:px-[24px] bg-[#0c1015] text-paper"
      id="certifications"
    >
      <header
        className="grid grid-cols-[1fr_2fr_1fr] max-[1000px]:grid-cols-[1fr_1.6fr] max-[640px]:block gap-[30px] items-end max-w-[1280px] mx-auto mb-[72px] max-[640px]:mb-[45px]"
        data-reveal
      >
        <span className="self-start font-mono text-[9px] text-gold tracking-[0.08em] uppercase max-[640px]:block max-[640px]:mb-[16px]" />
        <h2 className="m-0 text-[clamp(53px,6vw,94px)] max-[640px]:text-[58px] font-bold leading-[0.89] tracking-[-0.075em]">
          Learning,
          <br />
          <em className="font-serif italic font-normal">documented.</em>
        </h2>
        <p className="max-w-[215px] m-0 text-muted text-[12px] leading-[1.7] max-[1000px]:col-start-2 max-[640px]:mt-[22px]">
          Certificates earned through applied coursework and continued practice.
        </p>
      </header>
      <div className="cursor-pointer grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[16px] max-w-[1280px] mx-auto">
        {certifications.map((certificate) => (
          <article
            className="group p-[11px] border border-line bg-[#11161c] transition-all duration-[450ms] ease-editorial hover:-translate-y-[5px] hover:border-white/[0.28] hover:shadow-[0_20px_44px_rgba(0,0,0,0.24)] nth-[2]:delay-[80ms] nth-[3]:delay-[160ms] last:max-[1000px]:col-span-full last:max-[1000px]:max-w-[calc(50%-8px)] last:max-[640px]:col-auto last:max-[640px]:max-w-none motion-reduce:transition-none"
            key={certificate.id}
          >
            <div className="overflow-hidden aspect-[1.414/1] bg-[#ede8da]">
              <Image
                className="block w-full h-full object-cover transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.025]"
                src={certificate.image}
                alt={`${certificate.title} certificate`}
                width={1080}
                height={765}
              />
            </div>
            <div className="flex justify-between gap-[18px] pt-[16px] px-[5px] pb-[5px]">
              <div>
                <span className="m-0 font-mono text-[8px] leading-[1.55] text-muted tracking-[0.045em] uppercase">
                  {certificate.issuer}
                </span>
                <h3 className="max-w-[225px] mt-[8px] mb-0 text-[14px] max-[640px]:text-[13px] leading-[1.15] font-medium tracking-[-0.035em]">
                  {certificate.title}
                </h3>
              </div>
              <p className="m-0 font-mono text-[8px] leading-[1.55] text-muted tracking-[0.045em] uppercase text-right whitespace-nowrap">
                {certificate.date}
                <br />
                ID {certificate.id}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
