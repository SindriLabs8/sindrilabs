import CertificationCard from "@/components/certification-card"
import DirectionAwareSelection from "@/components/direction-aware-selection"
import { certifications } from "@/constants/certification"
import { EncryptedText } from "@/components/ui/encrypted-text"
import Link from "next/link"

export default function CertificationsSection() {
  const featuredCertifications = certifications.slice(0, 3)

  return (
    <section
      className="py-[150px] px-[max(5vw,32px)] max-[640px]:py-[96px] max-[640px]:px-[24px] bg-[#0c1015] text-paper"
      id="certifications"
    >
      <header
        className="grid grid-cols-[minmax(0,1fr)_minmax(220px,0.55fr)] max-[640px]:grid-cols-1 gap-[clamp(24px,5vw,64px)] items-end max-w-[1280px] mx-auto mb-[clamp(44px,7vw,72px)]"
        data-reveal
      >
        <h2 className="m-0 text-[clamp(48px,6vw,94px)] max-[640px]:text-[clamp(42px,11vw,58px)] font-bold leading-[0.94] tracking-[-0.075em]">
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
        <p className="max-w-[32ch] justify-self-end m-0 text-muted text-[12px] leading-[1.7] max-[640px]:mt-[-8px] max-[640px]:justify-self-start">
          <EncryptedText
            text="Certificates earned through applied coursework and continued practice."
            waitForIntro
          />
        </p>
      </header>
      <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-4 max-w-[1280px] mx-auto">
        {featuredCertifications.map((certificate, index) => (
          <CertificationCard
            key={certificate.id}
            certificate={certificate}
            className={
              index === featuredCertifications.length - 1
                ? "max-[1000px]:col-span-2 max-[1000px]:w-1/2 max-[1000px]:justify-self-center max-[640px]:col-span-1 max-[640px]:w-full"
                : undefined
            }
          />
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
