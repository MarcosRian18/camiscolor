import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sparkle } from "./Sparkle";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl min-w-0", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "mb-2 flex items-center gap-2 font-hand text-2xl text-primary",
              align === "center" && "justify-center",
            )}
          >
            <Sparkle className="size-4 text-gold" />
            {eyebrow}
          </p>
        )}
        <Tag className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{title}</Tag>
        {description && (
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
