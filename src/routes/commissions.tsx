import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CommissionForm } from "@/components/site/CommissionForm";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Sparkle } from "@/components/site/Sparkle";
import { commissionServices, formatPrice } from "@/data/site";

const serviceIds = commissionServices.map((s) => s.id);

export const Route = createFileRoute("/commissions")({
  validateSearch: (search: Record<string, unknown>): { modalidade?: string } => {
    const m = search["modalidade"];
    return typeof m === "string" && serviceIds.includes(m) ? { modalidade: m } : {};
  },
  head: () => ({
    meta: [
      { title: "Commissions — Encomendas personalizadas | camiscolor" },
      {
        name: "description",
        content:
          "Encomende chibi, icon, half body, full body, design de personagem ou ilustração personalizada.",
      },
      { property: "og:title", content: "Commissions — camiscolor" },
      {
        property: "og:description",
        content: "Modalidades, valores demonstrativos e formulário de encomenda personalizada.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommissionsPage,
});

function CommissionsPage() {
  const { modalidade } = Route.useSearch();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading
        as="h1"
        eyebrow="commissions"
        title={
          <>
            Encomendas <span className="text-gradient-rose">personalizadas</span>
          </>
        }
        description="Escolha a modalidade, conte sua ideia e eu transformo seu personagem em arte. Os valores mostrados são demonstrativos."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {commissionServices.map((s, i) => (
          <article
            key={s.id}
            className="group flex animate-rise flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={s.image}
                alt={`Exemplo de ${s.name}`}
                loading="lazy"
                className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-fade-bottom" />
              <span className="absolute bottom-4 right-4 rounded-full bg-background/80 px-4 py-1.5 font-display text-sm font-bold text-primary backdrop-blur">
                a partir de {formatPrice(s.price)}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-display text-xl font-bold">{s.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-muted-foreground">
                    <Check className="size-4 text-accent" /> {f}
                  </li>
                ))}
              </ul>
              <Button asChild variant="hero" size="xl" className="mt-6 w-full">
                <Link
                  to="/commissions"
                  search={{ modalidade: s.id }}
                  hash="pedido"
                  resetScroll={false}
                >
                  Solicitar encomenda
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>

      <section id="pedido" className="mt-24 scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-w-0">
            <Sparkle twinkle className="size-8 text-gold" />
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Formulário de pedido</h2>
            <p className="mt-4 text-muted-foreground">
              Quanto mais detalhes, melhor! Conte sobre o personagem, a personalidade, as cores e o
              clima que você imagina. Respondo com um orçamento e prazo.
            </p>
            <ol className="mt-8 space-y-4">
              {["Envie o pedido", "Receba o orçamento", "Acompanhe o esboço", "Receba sua arte"].map(
                (step, i) => (
                  <li key={step} className="flex items-center gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/50 font-display font-bold text-primary">
                      {i + 1}
                    </span>
                    <span className="font-medium">{step}</span>
                  </li>
                ),
              )}
            </ol>
          </div>
          <CommissionForm defaultModalidade={modalidade} />
        </div>
      </section>
    </div>
  );
}
