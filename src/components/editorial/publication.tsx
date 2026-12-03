"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Search,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { briefing, stories, storyPath } from "@/lib/editorial";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});
export const issueDate = dateFormat.format(new Date());

const footerLinks = [
  { name: "Home", href: "/blog" },
  { name: "Latest", href: "/blog/latest" },
];

const overlayTitle =
  "pr-[18px] font-serif text-[39px] leading-[.98] font-[650] tracking-[-.06em]";
const overlayStoryLink =
  "flex items-center justify-between gap-3 py-3 hover:text-primary";
const overlayStoryTitle =
  "mt-[3px] block font-serif text-[25px] leading-[.97] font-[630] tracking-[-.045em]";

function Wordmark() {
  return (
    <img
      className="block h-auto w-full mix-blend-multiply"
      src="/trial-post.png"
      alt="Trial Post"
      width="998"
      height="185"
    />
  );
}

function SearchDialog({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? stories.filter((story) =>
        terms.every((term) =>
          `${story.title} ${story.summary} ${story.author}`
            .toLowerCase()
            .includes(term),
        ),
      )
    : stories.slice(0, 4);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery("");
      }}
    >
      <DialogTrigger
        render={
          <Button
            size="icon"
            variant="outline"
            className={cn(
              "size-[34px] rounded-none border-border bg-transparent shadow-none hover:bg-transparent",
              className,
            )}
            aria-label="Search Trial Post"
          />
        }
      >
        <Search />
      </DialogTrigger>
      <DialogContent
        showCloseButton
        className="editorial-overlay max-h-[85dvh] max-w-[min(540px,100%_-_32px)] gap-3 overflow-auto rounded-none border-border border-t-[3px] border-t-primary p-[25px] shadow-none sm:max-w-[min(540px,100%_-_32px)]"
      >
        <DialogTitle className={overlayTitle}>Search Trial Post</DialogTitle>
        <DialogDescription className="text-muted-foreground">
          Find an article, topic or writer.
        </DialogDescription>
        <Input
          type="search"
          className="rounded-none border-border bg-[#fffdf8] text-[#171714] shadow-none placeholder:text-[#5b5953] focus-visible:border-primary"
          placeholder="Search by title, topic or writer"
          aria-label="Search articles"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p className="eyebrow" aria-live="polite">
          {terms.length
            ? `${results.length} ${results.length === 1 ? "result" : "results"}`
            : "From the front page"}
        </p>
        <ul className="border-t border-border">
          {results.map((story) => (
            <li key={story.slug} className="border-b border-border">
              <Link
                href={storyPath(story)}
                className={overlayStoryLink}
                onClick={() => setOpen(false)}
              >
                <strong className={overlayStoryTitle}>{story.title}</strong>
                <ArrowUpRight size={16} className="shrink-0 text-primary" />
              </Link>
            </li>
          ))}
          {results.length === 0 && (
            <li className="border-b border-border py-3 text-[13px] text-muted-foreground">
              No articles match your search. Try a different term.
            </li>
          )}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

function BriefingDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button className="h-[34px] rounded-none px-3 text-[11px] font-bold has-[>svg]:px-3 phone:h-8 phone:gap-[5px] phone:has-[>svg]:px-2">
            The Briefing <ArrowUpRight className="size-3.5" />
          </Button>
        }
      />
      <SheetContent className="editorial-overlay w-[min(100%,440px)] max-w-full gap-2.5 overflow-y-auto rounded-none border-border px-[23px] py-[29px] shadow-none">
        <SheetTitle className={overlayTitle}>The Briefing</SheetTitle>
        <SheetDescription>
          Three selected stories. Open a headline to read the full post.
        </SheetDescription>
        <ul className="my-2 border-t border-border">
          {briefing.map((story) => (
            <li key={story.slug} className="border-b border-border">
              <Link
                href={storyPath(story)}
                className={overlayStoryLink}
                onClick={() => setOpen(false)}
              >
                <strong className={overlayStoryTitle}>{story.title}</strong>
                <ArrowUpRight size={16} className="shrink-0 text-primary" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/blog/latest"
          className="text-link self-start"
          onClick={() => setOpen(false)}
        >
          Browse all posts <ArrowRight size={14} />
        </Link>
      </SheetContent>
    </Sheet>
  );
}

function Footer({ reading }: { reading: boolean }) {
  return (
    <footer
      className={cn(
        "page-width mt-[43px] border-t border-foreground pb-5 phone:mt-7",
        reading && "max-lg:pb-[calc(4rem_+_env(safe-area-inset-bottom,0px))]",
      )}
    >
      <div className="flex items-center justify-between gap-[18px] border-b border-border py-[15px] phone:grid phone:grid-cols-[1fr_auto] phone:gap-2">
        <Link href="/blog" className="block w-[120px] phone:w-[104px]">
          <Wordmark />
        </Link>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-semibold text-muted-foreground phone:col-span-full phone:row-start-2"
        >
          {footerLinks.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              className="hover:text-primary hover:underline hover:underline-offset-[3px]"
            >
              {name}
            </Link>
          ))}
        </nav>
        <Button
          variant="ghost"
          className="rounded-none text-[11px] text-primary phone:h-[29px] phone:p-0 phone:has-[>svg]:px-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
        >
          Back to top <ArrowUp className="size-3.5" />
        </Button>
      </div>
      <p className="mt-[11px] text-[10px] text-muted-foreground">
        © {new Date().getFullYear()} Trial Post. An editorial demo with
        fictional reporting.
      </p>
    </footer>
  );
}

export default function Publication({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reading = pathname.startsWith("/blog/article/");

  return (
    <div className="editorial-site">
      <a
        href="#content"
        className="fixed top-2 left-2 z-[100] -translate-y-[150%] bg-background px-3 py-2 focus:translate-y-0"
      >
        Skip to content
      </a>
      {reading ? (
        <header className="page-width grid h-[68px] grid-cols-[1fr_auto_1fr] items-center border-b border-foreground phone:h-[58px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-[7px] justify-self-start text-[11px] font-bold text-primary hover:underline hover:underline-offset-4"
            aria-label="Back to the front page"
          >
            <ArrowLeft size={16} />{" "}
            <span className="phone:hidden">Front Page</span>
          </Link>
          <Link href="/blog" className="block w-[145px] phone:w-[122px]">
            <Wordmark />
          </Link>
          <SearchDialog className="justify-self-end" />
        </header>
      ) : (
        <header className="page-width pt-[clamp(16px,2.5vw,28px)]">
          <div className="flex items-center justify-between gap-[18px] phone:gap-3">
            <Link
              href="/"
              className="block w-[clamp(188px,22vw,270px)] max-w-full min-w-0 phone:w-[clamp(110px,35vw,210px)]"
            >
              <Wordmark />
            </Link>
            <div className="grid justify-items-end gap-[7px] phone:gap-1">
              <p className="text-right text-[11px] font-[550] text-muted-foreground phone:text-[10px]">
                {issueDate}
              </p>
              <div className="flex items-center gap-2 phone:gap-1.5">
                <SearchDialog className="phone:h-8" />
                <BriefingDrawer />
              </div>
            </div>
          </div>
          <p className="mt-2.5 border-t border-foreground pt-[5px] text-right text-[8px] font-[650] tracking-[.22em] whitespace-nowrap uppercase phone:mt-2 phone:text-[7px] phone:tracking-[.16em]">
            Independent Stories
          </p>
        </header>
      )}
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer reading={reading} />
    </div>
  );
}
