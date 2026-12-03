import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return <div className={cn("grid grid-cols-1", className)}>{children}</div>;
}

export function BentoGridItem({
  className,
  contentClassName,
  descriptionClassName,
  title,
  description,
  header,
}: {
  className?: string;
  contentClassName?: string;
  descriptionClassName?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
}) {
  return (
    <article className={cn("flex min-w-0 flex-col", className)}>
      {header}
      <div className={cn("flex min-w-0 flex-1 flex-col", contentClassName)}>
        <div>{title}</div>
        <div
          className={cn(
            "mt-1.5 flex flex-1 flex-col gap-3 font-serif text-[18px] leading-[1.3] text-editorial-copy",
            descriptionClassName,
          )}
        >
          {description}
        </div>
      </div>
    </article>
  );
}
