import { createFileRoute, Link } from "@tanstack/react-router";
import { PolicyPageShell, PolicySection } from "@/components/policy-page";

export const Route = createFileRoute("/retourbeleid")({
  component: RetourbeleidPage,
});

function RetourbeleidPage() {
  return (
    <PolicyPageShell title="Retourbeleid">
      <p>
        Bij De Blije Knip kun je de meeste producten binnen 14 dagen na ontvangst
        retourneren. Hieronder lees je de voorwaarden.
      </p>

      <div className="rounded-2xl border-2 border-brand-gold/50 bg-brand-gold-soft/40 px-4 py-4 text-brand-ink">
        <p className="font-bold text-brand-green">Belangrijk: originele staat</p>
        <p className="mt-2">
          Producten en verpakkingen moeten in <strong>originele staat</strong> en{" "}
          <strong>ongebruikt</strong> zijn. Dozen mogen niet beschadigd zijn of
          gebruikt alsof ze open zijn gemaakt om mee te spelen. Eventuele zegels
          en labels moeten, waar van toepassing, intact blijven.
        </p>
      </div>

      <PolicySection title="Retourtermijn">
        <p>
          Je hebt 14 dagen de tijd om ons te laten weten dat je het product wilt
          retourneren, gerekend vanaf de dag dat je het product hebt ontvangen.
        </p>
      </PolicySection>

      <PolicySection title="Hoe retourneren?">
        <p>
          Neem eerst contact met ons op en vermeld je ordernummer en welk product
          je wilt retourneren. Daarna maken we de vervolgstappen met je af.
        </p>
        <p>
          Contact:{" "}
          <a
            href="mailto:blijknipexampleemail@gmail.com"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            blijknipexampleemail@gmail.com
          </a>
        </p>
        <p>
          Terugsturen per post is voor eigen rekening (retourkosten zijn voor
          de klant).
        </p>
        <p>
          Je kunt het product ook kosteloos naar de winkel brengen: Heiligeweg
          95B, 1561 DG Krommenie.
        </p>
      </PolicySection>

      <PolicySection title="Uitzonderingen">
        <p>
          Op mysterypakketten / verrassingspakketten is geen retour mogelijk.
        </p>
      </PolicySection>

      <PolicySection title="Meer informatie">
        <p>
          Zie ook onze{" "}
          <Link
            to="/algemene-voorwaarden"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            algemene voorwaarden
          </Link>
          .
        </p>
      </PolicySection>
    </PolicyPageShell>
  );
}
