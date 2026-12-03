import CertificationCard from "@/components/certification-card";
import { certifications } from "@/constants/certification";
import { EncryptedText } from "@/components/ui/encrypted-text";
import Link from "next/link";

export default function CertificationsPage() {
  return (
    <main className="min-h-[100dvh] py-[clamp(104px,12vw,140px)] px-[clamp(20px,5vw,64px)] bg-[#0c1015] text-paper">
      <header
        className="max-w-[800px] mx-auto mb-[clamp(44px,7vw,72px)]"
        data-reveal
      >
        <Link
          href="/"
          className="inline-block mb-[28px] font-mono text-[10px] tracking-[0.08em] uppercase text-gold no-underline"
        >
          <EncryptedText text="← Back home" waitForIntro />
        </Link>

        <h1 className="m-0 text-[clamp(58px,8vw,116px)] max-[640px]:text-[clamp(44px,11vw,58px)] font-bold leading-[0.9] tracking-[-0.08em]">
          <EncryptedText text="Learning," waitForIntro />
          <br />
          <em className="font-serif font-normal italic">
            <EncryptedText text="documented." waitForIntro />
          </em>
        </h1>
        <p className="m-0 mt-[18px] font-mono text-[10px] tracking-[0.08em] uppercase text-gold">
          <EncryptedText text="Credentials archive" waitForIntro />
        </p>
      </header>
      <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-4 max-w-[1280px] mx-auto">
        {certifications.map((certificate, index) => (
          <CertificationCard
            key={certificate.id}
            certificate={certificate}
            className={
              index === certifications.length - 1
                ? "max-[1000px]:col-span-2 max-[1000px]:w-1/2 max-[1000px]:justify-self-center max-[640px]:col-span-1 max-[640px]:w-full"
                : undefined
            }
          />
        ))}
      </div>
    </main>
  );
}
