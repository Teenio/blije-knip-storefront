import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles,
  Gamepad2,
  Gift,
  Shuffle,
  Menu,
  X,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Music2,
  ArrowRight,
  Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Assortiment", href: "#assortiment" },
  { label: "Verrassingspakketten", href: "#verrassingspakketten" },
  { label: "Contact", href: "#contact" },
];

function Index() {
  return (
    <div id="home" className="min-h-screen bg-brand-cream text-brand-ink">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Surprise />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-brand-green/10 bg-brand-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-green text-brand-gold">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl font-black tracking-tight text-brand-green">
            De Blije Knip
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-bold text-brand-ink/80 transition-colors hover:text-brand-green"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#verrassingspakketten"
          className="hidden rounded-full bg-brand-gold px-5 py-2.5 text-sm font-bold text-brand-gold-foreground shadow-[0_6px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)] md:inline-flex"
        >
          Bekijk pakketten
        </a>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full bg-brand-green text-brand-gold md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-green/10 bg-brand-cream md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-brand-ink/80 hover:bg-brand-green-soft hover:text-brand-green"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#verrassingspakketten"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-brand-gold px-5 py-2.5 text-center text-sm font-bold text-brand-gold-foreground"
            >
              Bekijk pakketten
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-green px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8">
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-brand-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-10 top-10 hidden animate-pulse text-brand-gold md:block"
      >
        <Sparkles className="h-8 w-8" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute left-8 bottom-10 hidden text-brand-gold/70 sm:block"
      >
        <Star className="h-6 w-6" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="animate-fade-in text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-deep/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
            <Sparkles className="h-3.5 w-3.5" /> Speelgoedwinkel in Krommenie
          </span>
          <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] text-brand-gold sm:text-5xl lg:text-6xl">
            Ontdek de leukste verrassingen bij De Blije Knip!
          </h1>
          <p className="mt-5 text-lg font-semibold text-brand-cream/90 sm:text-xl">
            Jouw favoriete speelgoedwinkel voor alle leeftijden in Krommenie.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="#verrassingspakketten"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-4 text-base font-bold text-brand-gold-foreground shadow-[0_8px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)]"
            >
              Bekijk Onze Verrassingspakketten
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#assortiment"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-gold/40 px-6 py-3.5 text-base font-bold text-brand-cream transition-colors hover:border-brand-gold hover:bg-brand-green-deep/40"
            >
              Ons assortiment
            </a>
          </div>
        </div>

        {/* Playful visual card */}
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative rotate-2 rounded-[2rem] border-4 border-brand-gold bg-brand-cream p-6 shadow-2xl transition-transform hover:rotate-0">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-brand-gold">
                Verrassing
              </span>
              <Gift className="h-6 w-6 text-brand-green" />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[Gamepad2, Sparkles, Star, Gift, Shuffle, Music2].map((Icon, i) => (
                <div
                  key={i}
                  className="grid aspect-square place-items-center rounded-2xl bg-brand-green-soft text-brand-green transition-transform hover:-translate-y-1"
                >
                  <Icon className="h-7 w-7" />
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-ink/60">
                  Vanaf
                </p>
                <p className="font-display text-3xl font-black text-brand-green">€2,79</p>
                <p className="text-xs font-semibold text-brand-ink/60">per 100 gram</p>
              </div>
              <div className="rounded-full bg-brand-gold px-3 py-1.5 text-xs font-bold text-brand-gold-foreground">
                Nieuw!
              </div>
            </div>
          </div>
          <div
            aria-hidden
            className="absolute -bottom-4 -left-4 -z-10 h-full w-full -rotate-3 rounded-[2rem] bg-brand-green-deep/40"
          />
        </div>
      </div>
    </section>
  );
}

const CATS = [
  {
    icon: Gamepad2,
    title: "Pokémon & Speelgoed",
    desc: "Van de nieuwste Pokémon kaarten tot Intex zwembaden en knuffels.",
  },
  {
    icon: Sparkles,
    title: "Trend Artikelen",
    desc: "De leukste rages, squishies en kleine cadeautjes voor een scherpe prijs.",
  },
  {
    icon: Shuffle,
    title: "Wisselend Assortiment",
    desc: "Kom wekelijks langs voor nieuwe, unieke items!",
  },
];

function Categories() {
  return (
    <section id="assortiment" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-green">
            Ons Assortiment
          </span>
          <h2 className="mt-4 font-display text-3xl font-black text-brand-green sm:text-4xl lg:text-5xl">
            Voor ieder wat wils
          </h2>
          <p className="mt-4 text-base font-semibold text-brand-ink/70">
            Ontdek onze categorieën vol speelplezier, trends en verrassingen.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CATS.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border-2 border-brand-green/10 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-xl"
            >
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-green text-brand-gold transition-transform group-hover:rotate-[-6deg] group-hover:scale-110">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-black text-brand-green">{title}</h3>
              <p className="mt-3 flex-1 text-sm font-semibold leading-relaxed text-brand-ink/70">
                {desc}
              </p>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green">
                Meer info
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-gold/0 transition-colors duration-300 group-hover:bg-brand-gold/20"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Surprise() {
  return (
    <section id="verrassingspakketten" className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-brand-gold bg-brand-green-soft p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-gold/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-green/20 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold-foreground">
                <Gift className="h-3.5 w-3.5" /> Bestseller
              </span>
              <h2 className="mt-5 font-display text-3xl font-black leading-tight text-brand-green sm:text-4xl lg:text-5xl">
                Onze Bekende Verrassingspakketten!
              </h2>
              <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-brand-ink/80 sm:text-lg">
                Scoor jouw ongeopende Vinted pakket. Een geweldige ervaring voor jezelf of als
                uniek cadeau!{" "}
                <span className="text-brand-green">
                  Slechts €2,79 per 100 gram.
                </span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-7 py-4 text-base font-bold text-brand-gold shadow-[0_8px_0_-2px_var(--brand-green-deep)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_0_-2px_var(--brand-green-deep)] active:translate-y-0 active:shadow-[0_2px_0_-1px_var(--brand-green-deep)]"
                >
                  Kom langs in de winkel
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <p className="mt-6 text-xs font-semibold italic text-brand-ink/60">
                Let op: Geen retouren op verrassingspakketten.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl border-4 border-brand-green bg-brand-cream p-8 text-center shadow-xl transition-transform hover:-rotate-1">
                <Gift className="mx-auto h-16 w-16 text-brand-green" />
                <p className="mt-4 font-display text-6xl font-black text-brand-green">€2,79</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-brand-ink/60">
                  per 100 gram
                </p>
                <div className="mt-6 h-px w-full bg-brand-green/10" />
                <p className="mt-4 text-sm font-semibold text-brand-ink/70">
                  Vinted verrassingspakketten — altijd ongeopend, altijd spannend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-brand-green-deep text-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gold text-brand-gold-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-black text-brand-gold">
                De Blije Knip
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-brand-cream/70">
              De gezelligste speelgoedwinkel van Krommenie. Voor jong, oud en alles daartussenin.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-black text-brand-gold">Adres</h4>
            <div className="mt-4 flex items-start gap-3 text-sm font-semibold text-brand-cream/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
              <p>
                Heiligeweg 95B
                <br />
                1561 DG Krommenie
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-black text-brand-gold">Openingstijden</h4>
            <ul className="mt-4 space-y-1.5 text-sm font-semibold text-brand-cream/80">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <span>
                  Ma – Vr: 10:00 – 18:00
                  <br />
                  Zaterdag: 10:00 – 17:00
                  <br />
                  Zondag: Gesloten
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-black text-brand-gold">Volg ons</h4>
            <div className="mt-4 flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Music2, label: "TikTok" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand-gold/30 text-brand-gold transition-all hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-gold-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs font-semibold text-brand-cream/60">
              Blijf op de hoogte van nieuwe pakketten en trends!
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-brand-cream/10 pt-6 text-xs font-semibold text-brand-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} De Blije Knip — Krommenie</p>
          <p>Met liefde gemaakt voor alle speelvogels.</p>
        </div>
      </div>
    </footer>
  );
}
