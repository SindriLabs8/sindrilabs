import CertificationCard from "@/components/certification-card"
import DirectionAwareSelection from "@/components/direction-aware-selection"
import { certifications } from "@/constants/certification"
import { EncryptedText } from "@/components/ui/encrypted-text"
import Link from "next/link"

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
          <EncryptedText text="Learning," waitForIntro />
          <br />
          <em className="font-serif italic font-normal">
            <DirectionAwareSelection
              className="font-[inherit] leading-[inherit] tracking-[inherit]"
              color="#3c7fb7"
            >
              <EncryptedText text="documented." waitForIntro />
            </DirectionAwareSelection>
          </em>
        </h2>
        <p className="max-w-[215px] m-0 text-muted text-[12px] leading-[1.7] max-[1000px]:col-start-2 max-[640px]:mt-[22px]">
          <EncryptedText
            text="Certificates earned through applied coursework and continued practice."
            waitForIntro
          />
        </p>
      </header>
      <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[16px] max-w-[1280px] mx-auto">
        {certifications.slice(0, 3).map((certificate) => (
          <CertificationCard key={certificate.id} certificate={certificate} />
        ))}
      </div>
      <div className="mt-[32px] flex justify-center">
        <Link
          href="/certifications"
          className="border border-line rounded-full px-[16px] py-[11px] font-mono text-[10px] text-paper no-underline transition-all duration-250 ease-editorial hover:bg-paper hover:text-ink"
        >
          <EncryptedText text="View all credentials →" waitForIntro />
        </Link>
      </div>
    </section>
  )
}
