import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SocialIcon } from "@/components/site/SocialIcon";
import { Sparkle } from "@/components/site/Sparkle";
import { socials } from "@/data/site";

export const Route = createFileRoute("/contato")({
  validateSearch: (search: Record<string, unknown>): { produto?: string } =>
    typeof search["produto"] === "string" ? { produto: search["produto"].slice(0, 120) } : {},
  head: () => ({
    meta: [
      { title: "Contato e redes sociais — camiscolor" },
      {
        name: "description",
        content: "Fale comigo pelo Twitter/X, Instagram, Discord ou e-mail profissional.",
      },
      { property: "og:title", content: "Contato — camiscolor" },
      {
        property: "og:description",
        content: "Redes sociais, e-mail profissional e formulário de contato.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { produto } = Route.useSearch();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-card p-8 sm:p-14">
        <div className="absolute inset-0 starfield opacity-70" />
        <div className="absolute -left-20 -top-20 size-72 rounded-full bg-gradient-rose opacity-25 blur-3xl" />
        <Sparkle twinkle className="absolute right-10 top-10 size-10 text-gold" />
        <div className="relative">
          <SectionHeading
        as="h1"
            eyebrow="vamos conversar"
            title={
              <>
                Me acompanhe nas <span className="text-gradient-rose">redes</span>
              </>
            }
            description="Novas artes, esboços, bastidores e avisos de vagas de commission. Escolha onde prefere me encontrar."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {socials.map((s, i) => (
              <a
                key={s.id}
                href={s.href}
                target={s.id === "email" ? undefined : "_blank"}
                rel="noreferrer"
                className="group flex animate-rise items-center gap-5 rounded-3xl border border-border/60 bg-background/60 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-rose text-primary-foreground">
                  <SocialIcon id={s.id} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-semibold">{s.name}</span>
                  <span className="block truncate text-sm text-primary">{s.handle}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{s.description}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="min-w-0">
          <h2 className="text-3xl font-bold sm:text-4xl">Mande uma mensagem</h2>
          <p className="mt-4 text-muted-foreground">
            Dúvidas sobre commissions, interesse em algum design autoral ou propostas de parceria.
            Respondo assim que possível!
          </p>
          {produto && (
            <p className="mt-6 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm">
              Interesse em: <span className="font-semibold text-primary">{produto}</span>
            </p>
          )}
        </div>
        <ContactForm key={produto ?? "none"} product={produto} />
      </section>
    </div>
  );
}
