import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Palette, PenTool, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sparkle } from "@/components/site/Sparkle";
import { SectionHeading } from "@/components/site/SectionHeading";
import { artist, artworks } from "@/data/site";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre mim — camiscolor" },
      {
        name: "description",
        content:
          "Conheça quem está por trás das ilustrações: estilo, técnicas, ferramentas e processo criativo.",
      },
      { property: "og:title", content: "Sobre mim — camiscolor" },
      {
        property: "og:description",
        content: "Estilo, técnicas e processo criativo em design de personagens 2D.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

// Textos demonstrativos — substitua pelas suas informações reais.
const experience = [
  { period: "Ano — ano", title: "Sua experiência aqui", text: "Ex.: commissions, projetos pessoais, colaborações." },
  { period: "Ano — ano", title: "Outro marco", text: "Ex.: um curso, um evento, um cliente ou uma publicação." },
  { period: "Hoje", title: "Commissions & designs autorais", text: "Ilustrações sob encomenda e criação de personagens originais." },
];

const tools = ["Ferramenta 1", "Ferramenta 2", "Mesa digitalizadora", "Pincéis personalizados"];

const process = [
  { icon: PenTool, title: "Esboço", text: "Ideias rápidas de pose, expressão e silhueta." },
  { icon: Wand2, title: "Lineart", text: "Linhas limpas que definem o personagem." },
  { icon: Palette, title: "Cores", text: "Paleta pensada para contar a personalidade." },
  { icon: Sparkles, title: "Acabamento", text: "Luz, brilhos e detalhes finais." },
];

function AboutPage() {
  const gallery = artworks.slice(0, 3);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <section className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-rose opacity-25 blur-2xl" />
          <div className="tape relative rotate-[-2deg] rounded-3xl bg-paper p-3 shadow-card">
            <img
              src={artist.avatar}
              alt={`Avatar artístico de ${artist.name}`}
              width={495}
              height={680}
              className="h-auto w-full rounded-2xl"
            />
            <p className="pt-2 text-center font-hand text-2xl text-paper-foreground">{artist.name}</p>
          </div>
          <Sparkle twinkle className="absolute -right-4 top-6 size-8 text-gold" />
        </div>

        <div className="min-w-0">
          <p className="font-hand text-3xl text-primary">sobre mim</p>
          <h1 className="mt-1 text-4xl font-extrabold sm:text-6xl">
            Oi! Eu sou <span className="text-gradient-rose">{artist.name}</span>
          </h1>
          <p className="mt-3 font-display text-lg text-accent">{artist.title}</p>
          <p className="mt-6 text-lg text-muted-foreground">
            Trabalho com design de personagens e ilustração 2D inspirada no universo dos animes e
            mangás. Gosto de criar personagens com personalidade marcante: das expressões fofas dos
            chibis às composições mais dramáticas, cheias de rosas, estrelas e luz.
          </p>
          <p className="mt-4 rounded-2xl border border-dashed border-border p-4 font-hand text-xl text-lavender">
            ✎ Texto demonstrativo — substitua por sua apresentação, trajetória e informações reais.
          </p>
          <Button asChild variant="hero" size="xl" className="mt-8">
            <Link to="/portfolio">
              Ver meu portfólio <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="mt-24 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-7 md:col-span-2">
          <h2 className="text-2xl font-bold">Especialidade & estilo</h2>
          <p className="mt-3 text-muted-foreground">
            Design de personagens e ilustração digital 2D com estética anime. Linhas limpas,
            sombreamento suave e paletas que combinam tons noturnos com destaques luminosos.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Character design", "Chibi", "Icons", "Half & Full body", "Concept art"].map((t) => (
              <span key={t} className="rounded-full bg-secondary px-4 py-1.5 text-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-border/60 bg-card p-7">
          <h2 className="text-2xl font-bold">Ferramentas</h2>
          <ul className="mt-4 space-y-2">
            {tools.map((t) => (
              <li key={t} className="flex items-center gap-2 text-muted-foreground">
                <Sparkle className="size-3 text-primary" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">Itens demonstrativos.</p>
        </div>
      </section>

      <section className="mt-24">
        <SectionHeading eyebrow="trajetória" title="Experiência" />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {experience.map((e, i) => (
            <li
              key={i}
              className="relative animate-rise rounded-3xl border border-border/60 bg-card p-6"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="font-hand text-xl text-primary">{e.period}</span>
              <h3 className="mt-1 text-lg font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 sketch-grid rounded-[2.5rem] p-8 sm:p-12">
        <p className="font-hand text-2xl text-primary">do esboço à arte final</p>
        <h2 className="mt-1 text-3xl font-bold sm:text-4xl">Processo criativo</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <div key={p.title} className="rounded-3xl bg-paper p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-paper-foreground text-paper">
                  <p.icon className="size-5" />
                </span>
                <span className="font-display text-4xl font-bold opacity-15">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm opacity-75">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 grid grid-cols-3 gap-4">
        {gallery.map((a) => (
          <img
            key={a.id}
            src={a.image}
            alt={a.title}
            loading="lazy"
            className="aspect-[3/4] w-full rounded-3xl border border-border/60 object-cover"
          />
        ))}
      </section>
    </div>
  );
}
