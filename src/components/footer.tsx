import ScrollButton from "@/components/scroll-button";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="min-h-[90px] px-[max(32px,calc((100vw-1280px)/2))] max-[800px]:py-[22px] max-[800px]:px-[24px] max-[800px]:gap-[10px] max-[800px]:flex-wrap flex items-center justify-between font-mono text-[9px] text-muted">
      <ScrollButton
        as="a"
        targetId="intro"
        className="flex items-center gap-[8px] font-mono text-[11px]"
      >
        <Image
          className="w-[24px] h-[24px] object-cover rounded-[7px]"
          src="/icon.jpg"
          alt="Tri Putra Harza"
          width={24}
          height={24}
          priority
        />
        <span>THR</span>
      </ScrollButton>
      <span>© 2025 Sindri Labs</span>
      <span>Made with care / no shortcuts</span>
    </footer>
  );
}
