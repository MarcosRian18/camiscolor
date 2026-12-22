import { Link } from "@tanstack/react-router";
import { artist, socials } from "@/data/site";
import { Logo, navItems } from "./SiteHeader";
import { SocialIcon } from "./SocialIcon";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border/60 starfield">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="min-w-0">
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">{artist.title}</p>
          <p className="mt-4 max-w-sm font-hand text-2xl text-lavender">{artist.tagline}</p>
        </div>
        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-2 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-3 md:justify-end">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target={s.id === "email" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={s.name}
              className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <SocialIcon id={s.id} className="size-5" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {artist.name} · Todas as ilustrações são protegidas por direitos
        autorais.
      </div>
    </footer>
  );
}
