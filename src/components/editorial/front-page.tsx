import { ArrowRight, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  briefing,
  dispatches,
  imagePath,
  lead,
  readingTime,
  stories,
  storyPath,
  type Story,
} from "@/lib/editorial";
import { cn } from "@/lib/utils";
import { BentoGrid, BentoGridItem } from "./bento-grid";
import { Card } from "@/components/ui/card";

export function SectionRule({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-[11px]">
      <span className="eyebrow gap-2">
        <span aria-hidden="true" className="size-1.5 bg-primary" />
        {title}
      </span>
      {detail && (
        <span className="font-mono text-[10px] tracking-[.09em] text-muted-foreground tabular-nums">
          {detail}
        </span>
      )}
    </div>
  );
}

function StoryGrid({ articles, list = false }: { articles: Story[]; list?: boolean }) {
  return (
    <BentoGrid
      className={
        list
          ? "border-t border-foreground"
          : "grid-cols-3 gap-editorial-gap phone:grid-cols-1 phone:gap-[22px]"
      }
    >
      {articles.map((story) => (
        <BentoGridItem
          key={story.slug}
          className={
            list
              ? cn(
                  "grid items-start gap-editorial-gap border-b border-border py-[21px] phone:gap-3 phone:py-4",
                  story.image ? "grid-cols-[minmax(0,1fr)_clamp(100px,24%,200px)]" : "grid-cols-1",
                )
              : undefined
          }
          contentClassName={list ? "col-start-1 row-start-1 max-w-[66ch]" : undefined}
          descriptionClassName={list ? "gap-2 phone:text-[16px]" : undefined}
          header={
            story.image && (
              <Link
                href={storyPath(story)}
                tabIndex={-1}
                aria-hidden="true"
                className={cn(
                  "group/photo block overflow-hidden bg-photo-placeholder",
                  list ? "col-start-2 row-start-1" : "mb-3.5 phone:mb-[9px]",
                )}
              >
                <Image
                  src={imagePath(story.image)}
                  alt=""
                  width={1200}
                  height={630}
                  loading="lazy"
                  className="w-full aspect-[1.9] object-cover transition-[scale,filter] duration-350 ease-[ease] group-hover/photo:scale-[1.015] group-hover/photo:brightness-105 motion-reduce:transition-none"
                />
              </Link>
            )
          }
          title={
            <h3
              className={cn(
                "font-serif text-[clamp(25px,2.2vw,34px)] leading-[1.06] font-[640] tracking-[-.044em]",
                list
                  ? "text-pretty phone:text-[clamp(22px,5.8vw,29px)]"
                  : "text-balance phone:text-[28px]",
              )}
            >
              <Link href={storyPath(story)} className="headline-link">
                {story.title}
              </Link>
            </h3>
          }
          description={
            <>
              <p>{story.summary}</p>
              <div
                className={cn(
                  "mt-auto flex flex-wrap gap-x-2.5 gap-y-1 font-sans text-[11px] text-muted-foreground",
                  !list && "border-t border-border pt-[9px]",
                )}
              >
                <span className="font-semibold text-foreground">{story.author}</span>
                <span>{readingTime(story)} min read</span>
              </div>
            </>
          }
        />
      ))}
    </BentoGrid>
  );
}

function LeadStory() {
  const image = lead.image;
  if (!image) return null;

  return (
    <article className="min-w-0">
      <div>
        <h1 className="mb-3 max-w-[20ch] font-serif text-[clamp(48px,5.6vw,82px)] leading-[.97] font-[640] tracking-[-.058em] text-balance stacked:text-[clamp(44px,8vw,70px)] phone:mb-2.5 phone:text-[clamp(40px,10.7vw,62px)]">
          <Link className="headline-link" href={storyPath(lead)}>
            {lead.title}
          </Link>
        </h1>
        <p className="max-w-[620px] font-serif text-[clamp(18px,1.75vw,24px)] leading-[1.28] text-pretty text-editorial-copy">
          {lead.summary}
        </p>
        <div className="mt-[15px] flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground small-phone:gap-1.5">
          <span className="inline-flex items-center gap-1">
            By <strong className="text-foreground">{lead.author}</strong>
          </span>
          <span className="size-[3px] rounded-full bg-[#a09d94]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1">
            <Clock3 size={13} /> {readingTime(lead)} min read
          </span>
          <Link href={storyPath(lead)} className="text-link ml-auto whitespace-nowrap small-phone:text-[11px]">
            Read story <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <figure className="mt-[18px] phone:mt-4">
        <Link
          className="group/photo block overflow-hidden bg-photo-placeholder"
          href={storyPath(lead)}
          aria-label={`Read ${lead.title}`}
        >
          <Image
            src={imagePath(image)}
            alt={image.alt}
            width={1792}
            height={768}
            priority
            className="w-full aspect-[2.28] object-cover object-[50%_55%] transition-[scale,filter] duration-350 ease-[ease] group-hover/photo:scale-[1.015] group-hover/photo:brightness-105 motion-reduce:transition-none stacked:aspect-[2.16] phone:aspect-[1.67]"
          />
        </Link>
        <figcaption className="editorial-caption">{image.caption}</figcaption>
      </figure>
    </article>
  );
}

function BriefingRail({ articles }: { articles: Story[] }) {
  return (
    <Card className="h-full gap-0 rounded-none border-0 border-t-2 border-t-primary bg-paper-tint p-[clamp(16px,2vw,25px)] shadow-none">
      <h2 className="editorial-heading">The Briefing</h2>
      <p className="mt-1 text-[12px] text-muted-foreground">
        Three selected stories to start with.
      </p>
      <ol className="mt-4 flex flex-1 flex-col border-t border-border tablet:grid tablet:grid-cols-3 tablet:border-b">
        {articles.map((story, index) => (
          <li
            key={story.slug}
            className="grid flex-1 grid-cols-[20px_minmax(0,1fr)] content-center gap-[9px] border-b border-border py-4 tablet:flex tablet:flex-col tablet:gap-1.5 tablet:border-b-0 tablet:px-3.5 tablet:first:pl-0 tablet:last:pr-0 tablet:[&:not(:first-child)]:border-l phone:gap-2"
          >
            <span
              className="pt-0.5 font-mono text-[11px] text-primary tabular-nums"
              aria-hidden="true"
            >
              0{index + 1}
            </span>
            <div>
              <h3 className="font-serif text-[clamp(22px,1.9vw,28px)] leading-[1.05] font-[625] tracking-[-.04em] phone:text-[25px]">
                <Link href={storyPath(story)} className="headline-link">
                  {story.title}
                </Link>
              </h3>
              <p className="mt-[5px] max-w-[42ch] font-serif text-[16px] leading-[1.25] text-muted-foreground narrow-rail:line-clamp-2">
                {story.summary}
              </p>
              <time
                className="mt-1.5 block font-mono text-[10px] whitespace-nowrap text-muted-foreground tabular-nums"
                dateTime={`${story.time}Z`}
              >
                {story.time} UTC
              </time>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/blog/latest" className="text-link mt-3.5 self-start">
        Browse all posts <ArrowRight size={14} />
      </Link>
    </Card>
  );
}

export default function FrontPage() {
  return (
    <div className="page-width pt-[clamp(22px,2.8vw,38px)] phone:pt-[22px]">
      <SectionRule title="The Front Page" />
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(266px,27%)] gap-editorial-gap stacked:grid-cols-1 phone:mt-[17px]">
        <LeadStory />
        <aside className="min-w-0" aria-label="The Briefing">
          <BriefingRail articles={briefing} />
        </aside>
      </div>
      <section
        className="mt-[clamp(30px,4vw,49px)] border-t border-foreground"
        aria-labelledby="dispatch-heading"
      >
        <div className="editorial-section-bar">
          <h2 id="dispatch-heading" className="editorial-heading phone:text-[28px]">
            Beyond the Headlines
          </h2>
          <Link href="/blog/latest" className="text-link shrink-0 small-phone:text-[11px]">
            All stories <ArrowRight size={15} />
          </Link>
        </div>
        <StoryGrid articles={dispatches.slice(0, 3)} />
      </section>
      <section className="mt-[38px] grid grid-cols-[104px_minmax(0,1fr)_auto] items-center gap-5 border-y border-border bg-paper-tint p-[clamp(16px,2.3vw,30px)] phone:mt-[22px] phone:grid-cols-1 phone:gap-[7px] phone:p-3.5">
        <div className="eyebrow">Editor’s Pick</div>
        <div>
          <h2 className="font-serif text-[30px] leading-[1.05] font-[650] tracking-[-.045em] phone:text-[26px]">
            <Link href={storyPath(dispatches[3])} className="headline-link">
              {dispatches[3].title}
            </Link>
          </h2>
          <p className="mt-1 font-serif text-[17px] leading-[1.2] text-editorial-copy">
            {dispatches[3].summary}
          </p>
        </div>
        <Link href={storyPath(dispatches[3])} className="text-link phone:mt-1">
          Read story <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}

export function LatestPage() {
  return (
    <div className="page-width min-h-[52vh] max-w-[930px] pt-[clamp(22px,2.8vw,38px)] phone:pt-[22px]">
      <header className="pt-[27px] pb-[30px]">
        <h1 className="font-serif text-[clamp(49px,7vw,94px)] leading-[.98] font-[680] tracking-[-.067em]">
          Latest
        </h1>
        <p className="mt-[7px] font-serif text-[23px] leading-[1.2] text-editorial-copy">
          All reporting and analysis from Trial Post.
        </p>
      </header>
      <StoryGrid articles={stories} list />
    </div>
  );
}
