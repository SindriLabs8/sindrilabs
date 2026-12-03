import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogNotFound() {
  return (
    <div className="page-width min-h-[52vh] pt-[clamp(22px,2.8vw,38px)] phone:pt-[22px]">
      <div className="flex items-center justify-between border-b border-border pb-[11px]">
        <span className="eyebrow">Trial Post</span>
        <span className="font-mono text-[10px] tracking-[.09em] text-muted-foreground">
          404
        </span>
      </div>
      <header className="pt-[27px] pb-[30px]">
        <h1 className="font-serif text-[clamp(49px,7vw,94px)] leading-[.98] font-[680] tracking-[-.067em]">
          Off the page.
        </h1>
        <p className="mt-[7px] font-serif text-[23px] leading-[1.2] text-editorial-copy">
          We couldn’t find the page you were looking for.
        </p>
        <Link href="/blog" className="text-link mt-6">
          Return to the front page <ArrowRight size={15} />
        </Link>
      </header>
    </div>
  );
}
