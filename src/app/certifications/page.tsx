import CertificationCard from "@/components/certification-card";
import { certifications } from "@/constants/certification";
import { EncryptedText } from "@/components/ui/encrypted-text";
import Link from "next/link";

export default function CertificationsPage() {
  return (
    <main className="min-h-screen py-[140px] px-[max(5vw,32px)] max-[640px]:py-[112px] max-[640px]:px-[24px] bg-[#0c1015] text-paper">
      <header
        className="max-w-[800px] mx-auto mb-[72px] max-[640px]:mb-[48px]"
        data-reveal
      >
        <Link
          href="/"
          className="inline-block mb-[28px] font-mono text-[10px] tracking-[0.08em] uppercase text-gold no-underline"
        >
          <EncryptedText text="← Back home" waitForIntro />
        </Link>

        <h1 className="m-0 text-[clamp(58px,8vw,116px)] font-bold leading-[0.82] tracking-[-0.08em]">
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
      <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[16px] max-w-[1280px] mx-auto">
        {certifications.map((certificate) => (
          <CertificationCard key={certificate.id} certificate={certificate} />
        ))}
      </div>
    </main>
  );
}
