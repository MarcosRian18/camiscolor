import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArtworkCard, ArtworkLightbox } from "@/components/site/ArtworkGallery";
import { SectionHeading } from "@/components/site/SectionHeading";
import { artworks, categories, type CategoryId } from "@/data/site";
import { cn } from "@/lib/utils";

type Filter = "all" | "featured" | CategoryId;
const validFilters: Filter[] = ["all", "featured", ...categories.map((c) => c.id)];

export const Route = createFileRoute("/portfolio")({
  validateSearch: (search: Record<string, unknown>): { categoria?: Filter } => {
    const c = search["categoria"] as Filter | undefined;
    return c && validFilters.includes(c) ? { categoria: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Portfólio — camiscolor" },
      {
        name: "description",
        content:
          "Galeria de ilustrações anime 2D: Chibi, Full Body, Icons, Half Body e principais trabalhos.",
      },
      { property: "og:title", content: "Portfólio — camiscolor" },
      {
        property: "og:description",
        content: "Explore as galerias de Chibi, Full Body, Icons, Half Body e Featured Works.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Tudo" },
  { id: "featured", label: "★ Principais Trabalhos" },
  ...categories.map((c) => ({ id: c.id as Filter, label: c.short })),
];

function PortfolioPage() {
  const { categoria = "all" } = Route.useSearch();
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => {
    if (categoria === "all") return artworks;
    if (categoria === "featured") return artworks.filter((a) => a.featured);
    return artworks.filter((a) => a.category === categoria);
  }, [categoria]);

  const current = categories.find((c) => c.id === categoria);
  const columns = items.length < 3 ? "sm:columns-2" : "sm:columns-2 lg:columns-3";

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading
        as="h1"
        eyebrow="portfolio gallery"
        title={
          <>
            Galeria de <span className="text-gradient-rose">ilustrações</span>
          </>
        }
        description="Navegue pelas modalidades e clique em qualquer arte para ver ampliada."
      />

      <div
        role="tablist"
        aria-label="Filtrar por categoria"
        className="sticky top-16 z-30 -mx-4 mt-10 flex gap-2 overflow-x-auto bg-background/80 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:flex-wrap sm:rounded-full sm:border sm:border-border/60 sm:px-3"
      >
        {filters.map((f) => (
          <Link
            key={f.id}
            to="/portfolio"
            search={f.id === "all" ? {} : { categoria: f.id }}
            role="tab"
            aria-selected={categoria === f.id}
            resetScroll={false}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              categoria === f.id
                ? "bg-gradient-rose text-primary-foreground shadow-glow"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {f.label}
          </Link>
        ))}
      </div>

      {(current || categoria === "featured") && (
        <div key={categoria} className="mt-8 max-w-2xl animate-page">
          <h2 className="text-2xl font-bold">
            {current ? current.label : "Principais Trabalhos"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {current
              ? current.description
              : "As obras mais representativas, de todas as modalidades."}
          </p>
        </div>
      )}

      <div key={`grid-${categoria}`} className={cn("mt-8 gap-5 [&>*]:mb-5", columns)}>
        {items.map((art, i) => (
          <div key={art.id} className="break-inside-avoid">
            <ArtworkCard art={art} index={i} onOpen={() => setOpen(i)} large={categoria === "featured"} />
          </div>
        ))}
      </div>

      <ArtworkLightbox items={items} index={open} onIndexChange={setOpen} />
    </div>
  );
}
