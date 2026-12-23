import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Heart, Sparkles } from "lucide-react";
import { Footer, Header, STORE_MAPS_URL, TopBar } from "@/components/site-chrome";

export const Route = createFileRoute("/over-ons")({
  component: OverOnsPage,
  head: () => ({
    meta: [
      { title: "Over ons — De Blije Knip" },
      {
        name: "description",
        content:
          "Het verhaal van Irene en De Blije Knip in Krommenie: speelgoedwinkel met liefde, lef en een knip voor leuke prijzen.",
      },
    ],
  }),
});

function OverOnsPage() {
  return (
    <div className="bg-page min-h-screen text-brand-ink">
      <TopBar />
      <Header />
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mx-auto mb-6 flex max-w-6xl flex-wrap items-center gap-1.5 text-sm font-semibold text-brand-ink/60">
          <Link to="/" className="hover:text-brand-green">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-brand-green">Over ons</span>
        </nav>

        <section className="relative mx-auto max-w-6xl overflow-hidden pb-16">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-brand-green/15 bg-brand-green-soft p-8 sm:p-12 lg:p-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-gold-soft/60 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-green/15 blur-3xl"
            />
            <Heart
              aria-hidden
              className="pointer-events-none absolute right-10 top-10 hidden h-5 w-5 text-brand-gold/50 motion-safe:animate-[heroHeartFloat_3s_ease-in-out_infinite] md:block"
            />
            <Sparkles
              aria-hidden
              className="pointer-events-none absolute bottom-10 left-10 hidden h-4 w-4 text-brand-gold/40 motion-safe:animate-pulse sm:block"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-cream">
                Over ons
              </span>
              <h1 className="mt-5 font-display text-3xl font-black leading-tight text-brand-green sm:text-4xl lg:text-5xl">
                Welkom bij De Blije Knip!
              </h1>

              <div className="mt-8 flex justify-center sm:justify-start">
                <figure className="flex w-36 flex-col items-center text-center sm:w-40">
                  <div className="overflow-hidden rounded-full border-4 border-brand-cream shadow-lg ring-2 ring-brand-green/15">
                    <img
                      src="/images/about/irene.jpg"
                      alt="Irene van De Blije Knip"
                      className="h-36 w-36 object-cover sm:h-40 sm:w-40"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-display text-lg font-black text-brand-green">Irene</p>
                    <p className="text-xs font-semibold text-brand-ink/55">Eigenaresse</p>
                  </figcaption>
                </figure>
              </div>

              <div className="mt-10 max-w-3xl space-y-4 text-base font-semibold leading-relaxed text-brand-ink/80 sm:text-lg">
                <p>Wat ontzettend leuk dat je een kijkje neemt in mijn webshop!</p>
                <p>
                  Mijn naam is Irene en in november 2025 besloot ik mijn droom achterna te gaan. Met
                  heel veel enthousiasme, een flinke dosis lef en natuurlijk ook een beetje gezonde
                  spanning opende ik de deuren van De Blije Knip in Krommenie.
                </p>
                <p>
                  Wat begon als een droom, is inmiddels een winkel geworden waar ik iedere dag met
                  veel liefde en plezier aan werk. Ik vind het heerlijk om mensen blij te maken, mee
                  te denken en steeds weer op zoek te gaan naar leuke, bijzondere én betaalbare
                  producten.
                </p>
                <p>
                  Maar De Blije Knip is meer dan alleen de fysieke winkel! Ook online wil ik je
                  verrassen met een leuk en steeds wisselend assortiment.
                </p>
                <p>
                  Goed om te weten: het assortiment in de webshop kan anders zijn dan wat je in de
                  winkel vindt. Online ontdek je namelijk ook producten die niet in de fysieke winkel
                  verkrijgbaar zijn. Zo valt er op beide plekken steeds iets nieuws te ontdekken!
                </p>
                <p>
                  Of je nu op zoek bent naar speelgoed, een origineel cadeautje of gewoon iets leuks
                  voor jezelf: ik hoop dat je hier iets vindt waar je blij van wordt.
                </p>
                <p>
                  Achter De Blije Knip staat geen groot bedrijf, maar gewoon ik. Met heel veel liefde,
                  enthousiasme en persoonlijke aandacht.
                </p>
                <div className="pt-2 text-brand-green">
                  <p>Veel shopplezier!</p>
                  <p className="mt-3">Liefs,</p>
                  <p className="font-display text-xl font-black">Irene</p>
                  <p className="text-sm font-bold text-brand-ink/60">De Blije Knip</p>
                </div>
              </div>

              <figure className="mt-10">
                <a
                  href={STORE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto block w-full max-w-md overflow-hidden rounded-3xl border border-brand-green/15 bg-brand-cream shadow-sm transition-shadow hover:shadow-md sm:max-w-lg"
                >
                  <img
                    src="/images/about/storefront.jpg"
                    alt="De Blije Knip winkelpui in Krommenie"
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-contain"
                  />
                </a>
                <figcaption className="mt-3 text-center text-sm font-semibold text-brand-ink/65">
                  Onze winkel in Krommenie — Heiligeweg 95B
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
