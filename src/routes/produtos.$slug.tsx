import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Expand, MessageCircleHeart } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ProductCard } from "@/components/site/ProductCard";
import { StatusBadge } from "@/components/site/StatusBadge";
import { formatPrice, products } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/produtos/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Produto não encontrado — camiscolor" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${p.name} — camiscolor` },
        { name: "description", content: p.concept },
        { property: "og:title", content: `${p.name} — camiscolor` },
        { property: "og:description", content: p.concept },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Produto não encontrado</h1>
      <Button asChild variant="hero" size="xl" className="mt-6">
        <Link to="/produtos">Voltar à loja</Link>
      </Button>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const idx = products.findIndex((p) => p.slug === product.slug);
  const prev = products[(idx - 1 + products.length) % products.length]!;
  const next = products[(idx + 1) % products.length]!;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link
        to="/produtos"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" /> Voltar à loja
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="group relative block w-full overflow-hidden rounded-[2rem] border border-border/60 bg-card"
            aria-label="Ampliar imagem"
          >
            <img
              key={active}
              src={product.images[active]}
              alt={product.name}
              className="max-h-[75vh] w-full animate-page object-contain"
            />
            <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-background/70 backdrop-blur transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Expand className="size-4" />
            </span>
          </button>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Imagem ${i + 1}`}
                  className={cn(
                    "size-20 overflow-hidden rounded-2xl border-2 transition-all",
                    active === i ? "border-primary" : "border-transparent opacity-60 hover:opacity-100",
                  )}
                >
                  <img src={img} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="rounded-full">
              {product.category}
            </Badge>
            <StatusBadge status={product.status} />
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 font-hand text-2xl text-lavender">{product.concept}</p>
          <p className="mt-6 text-muted-foreground">{product.description}</p>

          <div className="mt-8 rounded-3xl border border-border/60 bg-card p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Preço demonstrativo
            </p>
            <p className="mt-1 font-display text-4xl font-bold text-primary">
              {formatPrice(product.price)}
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-sm font-semibold">Características</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {product.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold">O que está incluído</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {product.includes.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {product.status === "vendido" ? (
                <Button variant="hero" size="xl" disabled>
                  Já foi vendido
                </Button>
              ) : (
                <Button asChild variant="hero" size="xl">
                  <Link to="/contato" search={{ produto: product.name }}>
                    <MessageCircleHeart /> Tenho interesse
                  </Link>
                </Button>
              )}
              <Button asChild variant="glass" size="xl">
                <Link to="/commissions">Quero algo parecido</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Sem pagamento online nesta versão — o contato é feito diretamente.
            </p>
          </div>

          <div className="mt-6 flex justify-between gap-3 text-sm">
            <Link
              to="/produtos/$slug"
              params={{ slug: prev.slug }}
              className="min-w-0 truncate text-muted-foreground hover:text-primary"
            >
              ← {prev.name}
            </Link>
            <Link
              to="/produtos/$slug"
              params={{ slug: next.slug }}
              className="min-w-0 truncate text-right text-muted-foreground hover:text-primary"
            >
              {next.name} →
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="text-2xl font-bold sm:text-3xl">Outros designs</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-h-[95vh] w-[95vw] max-w-5xl rounded-3xl border-border bg-card p-3 sm:rounded-3xl">
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <img
            src={product.images[active]}
            alt={product.name}
            className="max-h-[88vh] w-full rounded-2xl object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
