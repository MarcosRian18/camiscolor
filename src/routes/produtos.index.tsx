import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { products, type ProductStatus, statusLabel } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/produtos/")({
  head: () => ({
    meta: [
      { title: "Produtos e designs autorais — camiscolor" },
      {
        name: "description",
        content:
          "Personagens originais, chibis, concept arts e ilustrações exclusivas disponíveis para aquisição.",
      },
      { property: "og:title", content: "Produtos e designs autorais — camiscolor" },
      {
        property: "og:description",
        content: "Vitrine de designs de personagens originais e ilustrações exclusivas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

type Filter = "all" | ProductStatus;

function ProductsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const list = filter === "all" ? products : products.filter((p) => p.status === filter);
  const options: Filter[] = ["all", "disponivel", "reservado", "vendido"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading
        as="h1"
        eyebrow="shop"
        title={
          <>
            Designs <span className="text-gradient-rose">autorais</span>
          </>
        }
        description="Personagens originais, chibis, concept arts e ilustrações exclusivas. Preços demonstrativos nesta versão."
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setFilter(o)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-all",
              filter === o
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
            )}
          >
            {o === "all" ? "Todos" : statusLabel[o]}
          </button>
        ))}
      </div>
      <div key={filter} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>
      {list.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">Nenhum item nesse status.</p>
      )}
    </div>
  );
}
