import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brush } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArtworkCard, ArtworkLightbox } from "@/components/site/ArtworkGallery";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SocialIcon } from "@/components/site/SocialIcon";
import { Sparkle } from "@/components/site/Sparkle";
import {
  artist,
  artworks,
  categories,
  commissionServices,
  formatPrice,
  products,
  socials,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "camiscolor — Character Designer & Digital Illustrator" },
      {
        name: "description",
        content:
          "Transformando ideias em personagens e ilustrações únicas. Portfólio de chibi, full body, icons e half body em estilo anime 2D.",
      },
      { property: "og:title", content: "camiscolor — Character Designer & Digital Illustrator" },
      {
        property: "og:description",
        content: "Transformando ideias em personagens e ilustrações únicas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const featured = artworks.filter((a) => a.featured);
const categoryCover: Record<string, string> = {
  chibi: commissionServices.find((s) => s.id === "chibi")!.image,
  fullbody: commissionServices.find((s) => s.id === "fullbody")!.image,
  icon: commissionServices.find((s) => s.id === "icon")!.image,
  halfbody: commissionServices.find((s) => s.id === "halfbody")!.image,
};

function Index() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 starfield opacity-60" />
        <Sparkle twinkle className="absolute left-[8%] top-24 size-6 text-lavender" />
        <Sparkle twinkle delay={1.2} className="absolute left-[46%] top-16 size-4 text-gold" />
        <Sparkle twinkle delay={0.6} className="absolute bottom-24 left-[40%] size-8 text-primary" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
          <div className="min-w-0">
            <p className="animate-rise font-hand text-3xl text-primary">Olá, eu sou</p>
            <h1
              className="mt-1 animate-rise text-5xl font-extrabold leading-[0.95] sm:text-7xl lg:text-8xl"
              style={{ animationDelay: "80ms" }}
            >
              <span className="text-gradient-rose">{artist.name}</span>
            </h1>
            <p
              className="mt-5 animate-rise font-display text-lg font-medium tracking-wide text-accent sm:text-xl"
              style={{ animationDelay: "160ms" }}
            >
              {artist.title}
            </p>
            <p
              className="mt-6 max-w-xl animate-rise text-2xl font-semibold leading-snug sm:text-3xl"
              style={{ animationDelay: "240ms" }}
            >
              {artist.tagline}
            </p>
            <p
              className="mt-4 max-w-lg animate-rise text-muted-foreground"
              style={{ animationDelay: "320ms" }}
            >
              {artist.intro}
            </p>
            <div
              className="mt-8 flex animate-rise flex-wrap gap-3"
              style={{ animationDelay: "400ms" }}
            >
              <Button asChild variant="hero" size="xl">
                <Link to="/portfolio">
                  Explorar portfólio <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/commissions">
                  <Brush /> Solicitar encomenda
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-rose opacity-25 blur-3xl" />
            <div className="relative animate-rise overflow-hidden rounded-[2rem] border border-border/70 shadow-glow lg:ml-auto lg:w-[86%]">
              <img
                src={artist.heroArt}
                alt="Ilustração de personagem entre rosas e estrelas"
                width={510}
                height={686}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-2 w-36 animate-float sm:-left-8 sm:w-48">
              <div className="tape rounded-2xl bg-paper p-2 shadow-card">
                <img
                  src={artist.avatar}
                  alt="Chibi de cabelo turquesa com óculos"
                  width={495}
                  height={680}
                  className="h-auto w-full rounded-xl"
                />
                <p className="pt-1 text-center font-hand text-lg text-paper-foreground">
                  chibi ♡
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE (resumo) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 rounded-[2rem] border border-border/60 bg-card/60 p-6 sm:p-10 md:grid-cols-[220px_1fr]">
          <img
            src={artist.avatar}
            alt={`Avatar de ${artist.name}`}
            width={495}
            height={680}
            loading="lazy"
            className="mx-auto w-44 rounded-3xl border border-border md:w-full"
          />
          <div className="min-w-0">
            <p className="font-hand text-2xl text-primary">sobre mim</p>
            <h2 className="mt-1 text-3xl font-bold sm:text-4xl">
              Personagens com personalidade, do esboço à cor.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Trabalho com design de personagens e ilustrações 2D com estética anime. Aqui você
              encontra meus trabalhos autorais, designs disponíveis e as modalidades de encomenda.
            </p>
            <Button asChild variant="link" className="mt-4 px-0 text-base">
              <Link to="/sobre">
                Conhecer minha história <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PRINCIPAIS TRABALHOS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="featured works"
          title="Principais trabalhos"
          description="Uma seleção das criações que melhor representam meu estilo."
          action={
            <Button asChild variant="glass" size="xl">
              <Link to="/portfolio" search={{ categoria: "featured" }}>
                Ver todos <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          <div className="md:col-span-5 md:row-span-2">
            <ArtworkCard art={featured[0]!} onOpen={() => setOpen(0)} large />
          </div>
          <div className="md:col-span-7">
            <ArtworkCard art={featured[3]!} onOpen={() => setOpen(3)} large index={1} />
          </div>
          <div className="grid grid-cols-2 gap-5 md:col-span-7">
            <ArtworkCard art={featured[1]!} onOpen={() => setOpen(1)} index={2} />
            <ArtworkCard art={featured[2]!} onOpen={() => setOpen(2)} index={3} />
          </div>
        </div>
        <ArtworkLightbox items={featured} index={open} onIndexChange={setOpen} />
      </section>

      {/* MODALIDADES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="modalidades"
          title="Estilos de ilustração"
          description="Cada modalidade tem sua própria galeria. Escolha por onde começar."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to="/portfolio"
              search={{ categoria: c.id }}
              className="group relative aspect-[3/4] animate-rise overflow-hidden rounded-3xl border border-border/60"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <img
                src={categoryCover[c.id]}
                alt={c.label}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-fade-bottom" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-hand text-xl text-primary">0{i + 1}</p>
                <h3 className="font-display text-lg font-bold sm:text-2xl">{c.short}</h3>
                <p className="mt-1 hidden text-sm text-muted-foreground sm:line-clamp-2">
                  {c.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUTOS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="shop"
          title="Designs autorais"
          description="Personagens originais e ilustrações exclusivas disponíveis para adoção."
          action={
            <Button asChild variant="glass" size="xl">
              <Link to="/produtos">
                Ver loja <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* CTA ENCOMENDA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/40 bg-card p-8 sm:p-14">
          <div className="absolute inset-0 starfield opacity-70" />
          <div className="absolute -right-24 -top-24 size-80 rounded-full bg-gradient-rose opacity-30 blur-3xl" />
          <Sparkle twinkle className="absolute right-10 top-10 size-10 text-gold" />
          <Sparkle twinkle delay={1} className="absolute bottom-10 right-1/3 size-5 text-lavender" />
          <div className="relative max-w-2xl">
            <p className="font-hand text-2xl text-primary">commissions abertas</p>
            <h2 className="mt-1 text-3xl font-bold sm:text-5xl">
              Vamos dar vida ao seu personagem?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Chibi, icon, half body, full body ou um design completo do zero. Valores a partir de{" "}
              <span className="font-semibold text-foreground">
                {formatPrice(Math.min(...commissionServices.map((s) => s.price)))}
              </span>{" "}
              (demonstrativos).
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/commissions">
                  Solicitar encomenda <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/contato">Tirar dúvidas</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* REDES */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <SectionHeading
          eyebrow="vamos nos conectar"
          title="Acompanhe minhas criações"
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target={s.id === "email" ? undefined : "_blank"}
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-3xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-1 hover:border-accent"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <SocialIcon id={s.id} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{s.name}</span>
                <span className="block truncate text-sm text-muted-foreground">{s.handle}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
