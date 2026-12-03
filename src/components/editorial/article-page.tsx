"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Headphones,
  Link2,
  Pause,
  Play,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import ArticleContents, {
  type ContentsEntry,
} from "@/components/editorial/article-contents";
import { Button } from "@/components/ui/button";
import {
  imagePath,
  readingTime,
  stories,
  storyPath,
  type Story,
} from "@/lib/editorial";
import { issueDate } from "./publication";

const introEntry = { id: "introduction", title: "Introduction" };
const takeawayEntry = { id: "takeaway", title: "Takeaway" };

function Listen({ story }: { story: Story }) {
  const audio = useRef<SpeechSynthesisUtterance | null>(null);
  const [available, setAvailable] = useState(false);
  const [status, setStatus] = useState<"idle" | "playing" | "paused" | "error">(
    "idle",
  );

  useEffect(() => {
    setAvailable("speechSynthesis" in window);
    return () => {
      if (audio.current) {
        audio.current.onend = null;
        audio.current.onerror = null;
        window.speechSynthesis.cancel();
        audio.current = null;
      }
    };
  }, []);

  function toggle() {
    if (!available) return;
    const speech = window.speechSynthesis;
    if (status === "playing") {
      speech.pause();
      setStatus("paused");
      return;
    }
    if (status === "paused") {
      speech.resume();
      setStatus("playing");
      return;
    }
    const text = [
      story.title,
      story.summary,
      story.insight,
      ...(story.body?.map(({ paragraph }) => paragraph) ?? []),
      story.quote,
      story.takeaway,
    ].join("\n\n");
    const narration = new SpeechSynthesisUtterance(text);
    narration.lang = "en-US";
    narration.rate = 0.96;
    narration.onend = () => {
      audio.current = null;
      setStatus("idle");
    };
    narration.onerror = () => {
      audio.current = null;
      setStatus("error");
    };
    audio.current = narration;
    setStatus("playing");
    speech.speak(narration);
  }

  return (
    <div className="mt-3.5 mb-[27px] flex items-center gap-2.5 bg-paper-tint p-[9px]">
      <Button
        size="icon"
        className="size-[34px] rounded-none [&_svg:not([class*='size-'])]:size-3.5"
        onClick={toggle}
        disabled={!available}
        aria-label={status === "playing" ? "Pause narration" : "Play narration"}
      >
        {status === "playing" ? <Pause /> : <Play />}
      </Button>
      <div>
        <strong className="block text-[12px]">Listen to this article</strong>
        <p
          className="mt-px text-[10px] text-muted-foreground"
          aria-live="polite"
        >
          {!available
            ? "Narration is unavailable in this browser."
            : status === "error"
              ? "Narration couldn’t start. Please try again."
              : status === "playing"
                ? "Playing browser narration"
                : status === "paused"
                  ? "Narration paused"
                  : "Browser narration"}
        </p>
      </div>
      <Headphones
        className="mr-[5px] ml-auto text-primary"
        size={18}
        aria-hidden="true"
      />
    </div>
  );
}

function ShareArticle() {
  const [status, setStatus] = useState<"idle" | "copied" | "unavailable">(
    "idle",
  );

  return (
    <Button
      variant="outline"
      className="h-auto min-h-[30px] max-w-[138px] rounded-none border-border bg-transparent px-2 py-1 text-left text-[10px] whitespace-normal text-primary shadow-none has-[>svg]:px-2 hover:bg-transparent hover:text-primary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setStatus("copied");
        } catch {
          setStatus("unavailable");
        }
      }}
    >
      {status === "copied" ? (
        <Check className="size-3.5" />
      ) : (
        <Link2 className="size-3.5" />
      )}
      <span aria-live="polite">
        {status === "copied"
          ? "Link copied"
          : status === "unavailable"
            ? "Copy the address from your browser"
            : "Copy link"}
      </span>
    </Button>
  );
}

export default function ArticlePage({ story }: { story: Story }) {
  const reduceMotion = useReducedMotion();
  const contents = useMemo<ContentsEntry[]>(
    () => [introEntry, ...(story.body ?? []), takeawayEntry],
    [story],
  );
  const related = [
    ...stories.filter((item) => item.relatedGroup === story.relatedGroup),
    ...stories.filter((item) => item.relatedGroup !== story.relatedGroup),
  ]
    .filter((item) => item.slug !== story.slug)
    .slice(0, 3);
  const pullQuote = (
    <blockquote className="my-7 border-l-2 border-primary pt-[5px] pb-[3px] pl-[19px] text-[clamp(27px,4vw,39px)] leading-[1.05] font-[550] tracking-[-.035em] text-primary italic">
      “{story.quote}”
    </blockquote>
  );

  useEffect(() => {
    document.title = `${story.title} - Trial Post`;
  }, [story.title]);

  return (
    <Fragment key={story.slug}>
      <ArticleContents entries={contents} />
      <motion.article
        className="page-width pt-[clamp(30px,5vw,58px)]"
        initial={reduceMotion ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <header className="mx-auto max-w-reading">
          <h1 className="mb-3 font-serif text-[clamp(41px,6vw,80px)] leading-[.98] font-[650] tracking-[-.058em] text-balance">
            {story.title}
          </h1>
          <p className="font-serif text-[clamp(21px,2.6vw,27px)] leading-[1.25] text-pretty text-editorial-copy">
            {story.summary}
          </p>
          <div className="mt-[22px] grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3.5 border-y border-border py-[11px] text-[11px] text-muted-foreground phone:gap-2 small-phone:grid-cols-[minmax(0,1fr)_auto]">
            <div className="small-phone:col-span-full">
              <p>
                By <strong className="text-foreground">{story.author}</strong>
              </p>
              <p className="mt-[3px]">
                {issueDate} · {story.time} UTC
              </p>
            </div>
            <span className="flex items-center gap-[5px] whitespace-nowrap">
              <Clock3 size={14} />
              {readingTime(story)} min read
            </span>
            <ShareArticle />
          </div>
          <Listen story={story} />
        </header>
        {story.image && (
          <figure className="mx-auto max-w-[1000px]">
            <img
              src={imagePath(story.image)}
              alt={story.image.alt}
              fetchPriority="high"
              className="aspect-[2.35] max-h-[465px] w-full bg-photo-placeholder object-cover phone:aspect-[1.7]"
            />
            <figcaption className="editorial-caption">
              {story.image.caption}
            </figcaption>
          </figure>
        )}
        <div className="mt-[34px]">
          <div className="mx-auto max-w-reading font-serif text-[clamp(20px,2.3vw,24px)] leading-[1.5]">
            <h2 className="sr-only">{introEntry.title}</h2>
            <p
              id={introEntry.id}
              tabIndex={-1}
              className="scroll-mt-24 first-letter:float-left first-letter:mt-[.04em] first-letter:mr-[.1em] first-letter:text-[3.45em] first-letter:leading-[.76] first-letter:font-bold first-letter:text-primary"
            >
              {story.insight}
            </p>
            {story.body?.map(
              ({ id, title, paragraph, subsection, followedByQuote }) => (
                <Fragment key={id}>
                  {subsection ? (
                    <h3
                      id={id}
                      tabIndex={-1}
                      className="mt-6 mb-2 scroll-mt-24 text-[clamp(22px,3vw,28px)] leading-tight font-semibold tracking-[-.035em]"
                    >
                      {title}
                    </h3>
                  ) : (
                    <h2
                      id={id}
                      tabIndex={-1}
                      className="editorial-heading mt-8 mb-2.5 scroll-mt-24 phone:text-[28px]"
                    >
                      {title}
                    </h2>
                  )}
                  <p>{paragraph}</p>
                  {followedByQuote && pullQuote}
                </Fragment>
              ),
            )}
            {!story.body?.some((section) => section.followedByQuote) &&
              pullQuote}
            <h2
              id={takeawayEntry.id}
              tabIndex={-1}
              className="editorial-heading mt-8 mb-2.5 scroll-mt-24 phone:text-[28px]"
            >
              {takeawayEntry.title}
            </h2>
            <p>
              {story.takeaway}{" "}
              <span
                className="inline-block size-[7px] bg-primary"
                aria-hidden="true"
              />
            </p>
            <p className="mt-5 font-sans text-[11px] leading-[1.5] text-muted-foreground">
              This article is part of an editorial demonstration.
            </p>
          </div>
        </div>
        <section
          className="mx-auto mt-9 max-w-[1010px] border-t border-foreground"
          aria-labelledby="related-heading"
        >
          <div className="editorial-section-bar">
            <h2
              id="related-heading"
              className="editorial-heading phone:text-[28px]"
            >
              Related Stories
            </h2>
            <Link
              href="/blog/latest"
              className="text-link shrink-0 small-phone:text-[11px]"
            >
              More from Trial Post <ArrowRight size={15} />
            </Link>
          </div>
          <ul className="grid grid-cols-3 border-t border-border phone:grid-cols-1">
            {related.map((item) => (
              <li
                key={item.slug}
                className="border-r border-border px-3.5 pt-3 pb-[5px] first:pl-0 last:border-r-0 last:pr-0 phone:border-r-0 phone:border-b phone:px-0 phone:py-2.5"
              >
                <h3 className="mt-[5px] font-serif text-[25px] leading-[1.02] font-[630] tracking-[-.035em]">
                  <Link
                    href={storyPath(item)}
                    className="headline-link flex items-baseline justify-between gap-[7px]"
                  >
                    {item.title}
                    <ArrowUpRight size={17} className="shrink-0 text-primary" />
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </section>
      </motion.article>
    </Fragment>
  );
}
