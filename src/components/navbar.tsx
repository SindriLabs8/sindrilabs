"use client";

import Icon from "@/components/icon";
import { scrollToSection } from "@/lib/scroll";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  ["intro", "Index"],
  ["work", "Work"],
  ["thinking", "Skills"],
  ["certifications", "Credentials"],
  ["journey", "Experience"],
  ["contact", "Contact"],
] as const;

export default function Navbar() {
  const [active, setActive] = useState("intro");
  const [hidden, setHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let last = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      document.documentElement.style.setProperty(
        "--scroll-ratio",
        ratio.toFixed(4),
      );
      setScrollProgress(Math.round(ratio * 100));
      setHidden(y > 130 && y > last);
      last = y;

      const marker = window.innerHeight * 0.34;
      let current = "intro";
      NAV_ITEMS.forEach(([id]) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      });
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const go = (id: string) => {
    setActive(id);
    scrollToSection(id);
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 z-130 h-[5px] bg-white/15 pointer-events-none isolate motion-reduce:hidden"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={scrollProgress}
      >
        <i
          className="block w-full h-full origin-left bg-linear-to-r from-[#6aaee8] to-[#b9dbf6] shadow-[0_1px_10px_rgba(90,166,232,0.56)] will-change-transform transition-transform duration-120 ease-out motion-reduce:transition-none"
          style={{ transform: "scaleX(var(--scroll-ratio, 0))" }}
        />
        <span className="fixed z-131 top-[14px] right-[27px] max-[800px]:top-[10px] max-[800px]:right-[14px] px-[7px] py-[5px] border border-[rgba(130,190,238,0.33)] rounded-[99px] bg-[rgba(9,12,16,0.9)] backdrop-blur-[10px] text-[#e4f1fc] font-mono text-[8px] tracking-[0.04em] opacity-100 transition-all duration-300 ease-editorial">
          {scrollProgress}%
        </span>
      </div>
      <nav
        className={`fixed top-[18px] left-1/2 w-[min(1240px,calc(100%-44px))] max-[800px]:w-[calc(100%-24px)] h-[58px] pl-[13px] pr-[9px] border border-line rounded-[16px] bg-[rgba(12,12,12,0.64)] backdrop-blur-[18px] z-125 pointer-events-auto grid grid-cols-[1fr_auto_1fr] max-[800px]:grid-cols-[1fr_auto] items-center transition-[translate,background,box-shadow,border-color] duration-[550ms,450ms,450ms,450ms] ease-editorial ${
          hidden
            ? "-translate-x-1/2 -translate-y-[100px]"
            : "-translate-x-1/2 translate-y-0 shadow-[0_12px_32px_rgba(0,0,0,calc(0.06+var(--scroll-ratio,0)*0.16))]"
        }`}
      >
        <a
          href="#intro"
          className="flex items-center gap-[8px] font-mono text-[11px]"
          onClick={(event) => {
            event.preventDefault();
            go("intro");
          }}
        >
          <Image
            className="w-[24px] h-[24px] object-cover rounded-[7px]"
            src="/icon.jpg"
            alt="Triputra Harza"
            width={24}
            height={24}
            priority
          />
          <span>Tri Putra Harza</span>
        </a>
        <div className="flex max-[800px]:hidden p-[3px] rounded-[10px] bg-white/[0.03]">
          {NAV_ITEMS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`relative border-0 font-mono text-[10px] py-[7px] px-[12px] rounded-[7px] cursor-pointer transition-all duration-250 hover:bg-[#1b252f] hover:text-paper after:content-[''] after:absolute after:left-[12px] after:right-[12px] after:bottom-[3px] after:h-px after:bg-[#8dc3ef] after:origin-center after:transition-transform after:duration-300 after:ease-editorial ${
                active === id
                  ? "bg-[#1b252f] text-paper after:scale-x-100"
                  : "bg-transparent text-muted after:scale-x-0 hover:after:scale-x-[0.65]"
              }`}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="justify-self-end flex items-center gap-[11px]">
          <Link
            href="/blog"
            className="font-mono text-[10px] text-muted transition-colors hover:text-paper"
          >
            Blog
          </Link>
          <span
            className="mr-[1px] max-[800px]:block max-[800px]:mr-[3px] text-[#9fcaf0] font-mono text-[8px] tracking-[0.05em]"
            aria-label={`Scroll progress ${scrollProgress}%`}
          >
            {scrollProgress.toString().padStart(2, "0")}%
          </span>
          <a
            className="text-muted pt-[4px] max-[800px]:hidden"
            href="https://github.com/THRG1170"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon n="github" />
          </a>
          <button
            type="button"
            className="group flex items-center gap-[10px] border-0 bg-paper text-[#111] py-[10px] px-[13px] rounded-[9px] text-[10px] font-bold cursor-pointer transition-all duration-[350ms] ease-editorial hover:bg-gold hover:-translate-y-[2px] motion-reduce:transition-none"
            onClick={() => go("contact")}
          >
            Start a project{" "}
            <span className="transition-transform duration-300 ease-editorial group-hover:translate-x-[2px]">
              <Icon n="arrow" size={14} />
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
