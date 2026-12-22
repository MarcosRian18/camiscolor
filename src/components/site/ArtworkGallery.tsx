import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { type Artwork, categoryLabel } from "@/data/site";
import { cn } from "@/lib/utils";

export function ArtworkCard({
  art,
  onOpen,
  large = false,
  index = 0,
}: {
  art: Artwork;
  onOpen: () => void;
  large?: boolean;
  index?: number;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group relative block w-full animate-rise overflow-hidden rounded-3xl border border-border/60 bg-card text-left shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      aria-label={`Ampliar ${art.title}`}
    >
      <img
        src={art.image}
        alt={`${art.title} — ${art.description}`}
        width={art.width}
        height={art.height}
        loading="lazy"
        className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-fade-bottom opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <Badge variant="secondary" className="mb-2 rounded-full bg-background/70 backdrop-blur">
            {categoryLabel(art.category)}
          </Badge>
          <h3 className={cn("truncate font-display font-semibold", large ? "text-2xl" : "text-lg")}>
            {art.title}
          </h3>
        </div>
        <span className="grid size-10 shrink-0 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Expand className="size-4" />
        </span>
      </div>
    </button>
  );
}

export function ArtworkLightbox({
  items,
  index,
  onIndexChange,
}: {
  items: Artwork[];
  index: number | null;
  onIndexChange: (i: number | null) => void;
}) {
  const art = index === null ? null : items[index];
  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  return (
    <Dialog open={art !== null} onOpenChange={(o) => !o && onIndexChange(null)}>
      <DialogContent className="max-h-[94vh] w-[95vw] max-w-6xl overflow-y-auto rounded-3xl border-border bg-card p-0 sm:rounded-3xl">
        {art && (
          <div className="grid md:grid-cols-[minmax(0,1fr)_320px]">
            <div className="relative grid place-items-center bg-background/60 p-3 sm:p-6">
              <img
                key={art.id}
                src={art.image}
                alt={art.title}
                width={art.width}
                height={art.height}
                className="max-h-[78vh] w-auto animate-page rounded-2xl object-contain"
              />
              {items.length > 1 && (
                <>
                  <Button
                    variant="glass"
                    size="icon"
                    className="absolute left-3 top-1/2 size-11 -translate-y-1/2"
                    onClick={() => go(-1)}
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="size-5" />
                  </Button>
                  <Button
                    variant="glass"
                    size="icon"
                    className="absolute right-3 top-1/2 size-11 -translate-y-1/2"
                    onClick={() => go(1)}
                    aria-label="Próxima"
                  >
                    <ChevronRight className="size-5" />
                  </Button>
                </>
              )}
            </div>
            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <Badge className="w-fit rounded-full bg-accent text-accent-foreground hover:bg-accent">
                {categoryLabel(art.category)}
              </Badge>
              <DialogTitle className="font-display text-2xl font-bold">{art.title}</DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">
                {art.description}
              </DialogDescription>
              {art.featured && (
                <p className="font-hand text-xl text-gold">★ Um dos principais trabalhos</p>
              )}
              <p className="mt-auto text-xs text-muted-foreground">
                {index! + 1} / {items.length} · use as setas do teclado para navegar
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
