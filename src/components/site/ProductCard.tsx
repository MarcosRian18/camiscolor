import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/data/site";
import { StatusBadge } from "./StatusBadge";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article
      className="group flex animate-rise flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <Link
        to="/produtos/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-[4/5] overflow-hidden"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <StatusBadge status={product.status} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Badge variant="outline" className="w-fit rounded-full text-muted-foreground">
          {product.category}
        </Badge>
        <h3 className="font-display text-xl font-semibold leading-snug">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.concept}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <div>
            <p className="text-xs text-muted-foreground">Preço demonstrativo</p>
            <p className="font-display text-2xl font-bold text-primary">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button asChild variant="glass" size="sm" className="h-10 rounded-full">
            <Link to="/produtos/$slug" params={{ slug: product.slug }}>
              Ver detalhes
            </Link>
          </Button>
          {product.status === "vendido" ? (
            <Button variant="hero" size="sm" className="h-10 rounded-full" disabled>
              Vendido
            </Button>
          ) : (
            <Button asChild variant="hero" size="sm" className="h-10 rounded-full">
              <Link to="/contato" search={{ produto: product.name }}>
                Tenho interesse
              </Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
