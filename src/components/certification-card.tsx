import Image from "next/image"
import { FollowerPointerCard } from "@/components/ui/following-pointer"

type CertificationCardProps = {
  certificate: {
    title: string
    issuer: string
    date: string
    id: string
    image: string
  }
}

export default function CertificationCard({
  certificate,
}: CertificationCardProps) {
  return (
    <FollowerPointerCard title="SindriLabs8">
      <article className="group p-[11px] border border-line bg-[#11161c] transition-all duration-[450ms] ease-editorial hover:-translate-y-[5px] hover:border-white/[0.28] hover:shadow-[0_20px_44px_rgba(0,0,0,0.24)] nth-[2]:delay-[80ms] nth-[3]:delay-[160ms] last:max-[1000px]:col-span-full last:max-[1000px]:max-w-[calc(50%-8px)] last:max-[640px]:col-auto last:max-[640px]:max-w-none motion-reduce:transition-none">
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
    </FollowerPointerCard>
  )
}
