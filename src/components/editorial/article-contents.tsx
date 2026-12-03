"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronDown, List } from "lucide-react";
import { Popover } from "@base-ui/react/popover";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type ContentsEntry = {
  id: string;
  title: string;
  subsection?: boolean;
};

function ContentsLinks({
  entries,
  active,
  onPick,
}: {
  entries: ContentsEntry[];
  active: string;
  onPick: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}) {
  return (
    <nav aria-label="Article contents">
      <ol className="grid gap-0.5">
        {entries.map(({ id, title, subsection }) => (
          <li key={id} className={subsection ? "pl-4" : undefined}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className="relative flex min-h-8 items-center py-1.5 pr-1 pl-3.5 text-[13px] leading-snug text-muted-foreground hover:bg-paper-tint hover:text-foreground aria-[current=location]:font-semibold aria-[current=location]:text-primary"
              onClick={(event) => onPick(event, id)}
            >
              {id === active && (
                <span
                  aria-hidden="true"
                  className="absolute left-0.5 size-1 rounded-full bg-primary"
                />
              )}
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function ArticleContents({ entries }: { entries: ContentsEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id ?? "");
  const [rail, setRail] = useState<"closed" | "preview" | "pinned">("closed");
  const [sheetOpen, setSheetOpen] = useState(false);
  const hoverTimer = useRef<number | undefined>(undefined);
  const railPanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headings = entries
      .map(({ id }) => document.getElementById(id))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      () => {
        const readingLine = Math.min(128, window.innerHeight * 0.3);
        const current = [...headings]
          .reverse()
          .find((heading) => heading.getBoundingClientRect().top <= readingLine);
        if (current) setActive(current.id);
      },
      { rootMargin: "-30% 0px -65% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [entries]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!entries.some((entry) => entry.id === id)) return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({
        block: "start",
        behavior: "auto",
      });
      setActive(id);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [entries]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  function closePreview() {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      if (!railPanel.current?.contains(document.activeElement)) {
        setRail((current) => (current === "preview" ? "closed" : current));
      }
    }, 180);
  }

  function pick(event: MouseEvent<HTMLAnchorElement>, id: string, fromSheet = false) {
    if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    setRail("closed");
    if (fromSheet) setSheetOpen(false);
    window.history.pushState(null, "", `#${id}`);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    target.focus({ preventScroll: true });
    setActive(id);
  }

  const activeTitle = entries.find((entry) => entry.id === active)?.title;

  return (
    <>
      <aside className="fixed top-1/2 right-[max(var(--spacing-page-gutter),calc((100%_-_1248px)/2))] z-10 hidden -translate-y-1/2 lg:block">
        <Popover.Root
          open={rail !== "closed"}
          onOpenChange={(open) => setRail(open ? "pinned" : "closed")}
        >
          <Popover.Trigger
            render={
              <Button
                type="button"
                variant="ghost"
                aria-label="On this page"
                className="h-auto w-10 flex-col items-end gap-2 rounded-none bg-background/95 px-3 py-4"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  window.clearTimeout(hoverTimer.current);
                  setRail((current) => (current === "closed" ? "preview" : current));
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") closePreview();
                }}
                onClick={(event) => {
                  event.preventDefault();
                  window.clearTimeout(hoverTimer.current);
                  setRail((current) => (current === "pinned" ? "closed" : "pinned"));
                  if (rail === "preview") railPanel.current?.querySelector("a")?.focus();
                }}
              >
                {entries.map(({ id, subsection }) => (
                  <span
                    key={id}
                    aria-hidden="true"
                    className={cn(
                      "h-0.5 w-4 shrink-0 bg-muted-foreground/35",
                      subsection && "w-2.5",
                      id === active && "bg-primary",
                    )}
                  />
                ))}
              </Button>
            }
          />
          <Popover.Portal>
            <Popover.Positioner side="left" align="center" sideOffset={8} collisionPadding={16}>
              <Popover.Popup
                ref={railPanel}
                aria-label="On this page"
                className="editorial-overlay z-30 max-h-[var(--available-height)] w-[252px] max-w-[var(--available-width)] overflow-auto border border-border bg-popover px-4 py-3 shadow-sm motion-safe:animate-editorial-fade"
                onPointerEnter={() => window.clearTimeout(hoverTimer.current)}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") closePreview();
                }}
              >
                <p className="eyebrow mb-2">On this page</p>
                <ContentsLinks entries={entries} active={active} onPick={pick} />
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </aside>

      <div className="page-width fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom,0px))] z-10 max-w-reading lg:hidden">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="h-10 w-full justify-start gap-2 overflow-hidden rounded-none border-border bg-background px-3 text-[12px] shadow-none hover:bg-paper-tint"
              >
                <List className="size-4 text-primary" aria-hidden="true" />
                <span>On this page</span>
                <span
                  className="ml-auto truncate font-normal text-muted-foreground"
                  aria-hidden="true"
                >
                  {activeTitle}
                </span>
                <ChevronDown className="size-3.5 text-primary" aria-hidden="true" />
              </Button>
            }
          />
          <SheetContent
            side="bottom"
            className="editorial-overlay max-h-[78dvh] gap-4 overflow-y-auto border-border px-5 pt-6 pb-[max(24px,env(safe-area-inset-bottom))] shadow-none"
          >
            <SheetTitle className="font-serif text-[30px] leading-none">
              On this page
            </SheetTitle>
            <SheetDescription className="sr-only">
              Jump to a section of this article.
            </SheetDescription>
            <ContentsLinks
              entries={entries}
              active={active}
              onPick={(event, id) => pick(event, id, true)}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
