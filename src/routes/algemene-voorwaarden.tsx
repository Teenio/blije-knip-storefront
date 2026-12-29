import { createFileRoute, Link } from "@tanstack/react-router";
import { PolicyPageShell, PolicySection } from "@/components/policy-page";

export const Route = createFileRoute("/algemene-voorwaarden")({
  component: AlgemeneVoorwaardenPage,
});

function AlgemeneVoorwaardenPage() {
  return (
    <PolicyPageShell title="Algemene voorwaarden">
      <p>
        Deze algemene voorwaarden gelden voor bestellingen via de webshop van
        De Blije Knip.
      </p>

      <PolicySection title="Identiteit van de verkoper">
        <p>
          De Blije Knip
          <br />
          Heiligeweg 95B
          <br />
          1561 DG Krommenie
          <br />
          KvK: 98358073
          <br />
          E-mail:{" "}
          <a
            href="mailto:deblijeknip@hotmail.com"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            deblijeknip@hotmail.com
          </a>
        </p>
      </PolicySection>

      <PolicySection title="Bestellingen, prijzen en betaling">
        <p>
          Alle prijzen op de website zijn in euro’s en inclusief btw, tenzij
          anders vermeld. Een bestelling is bindend wanneer je de bestelling in
          de webshop afrondt en de betaling is geaccepteerd. We behouden ons het
          recht voor een bestelling te weigeren of te annuleren bij kennelijke
          fouten (zoals een onjuiste prijs).
        </p>
      </PolicySection>

      <PolicySection title="Levering en ophalen">
        <p>
          Bestellingen kunnen worden verzonden of, waar aangeboden, in de
          winkel worden opgehaald. Levertijden zijn indicatief. Voor
          producten die alleen in de winkel verkrijgbaar zijn, geldt ophalen in
          de winkel.
        </p>
      </PolicySection>

      <PolicySection title="Retourneren">
        <p>
          Voor retourneren gelden de regels in ons{" "}
          <Link
            to="/retourbeleid"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            retourbeleid
          </Link>
          . Kort samengevat: binnen 14 dagen, in originele staat en ongebruikt.
        </p>
      </PolicySection>

      <PolicySection title="Aansprakelijkheid">
        <p>
          We doen ons best om productinformatie zo zorgvuldig mogelijk te tonen.
          Kleine afwijkingen in kleur of afbeelding kunnen voorkomen. Onze
          aansprakelijkheid is beperkt tot wat de wet toestaat.
        </p>
      </PolicySection>

      <PolicySection title="Toepasselijk recht">
        <p>
          Op deze voorwaarden is Nederlands recht van toepassing.
        </p>
      </PolicySection>

      <PolicySection title="Privacy">
        <p>
          Hoe we met persoonsgegevens omgaan, staat in ons{" "}
          <Link
            to="/privacy"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            privacybeleid
          </Link>
          .
        </p>
      </PolicySection>
    </PolicyPageShell>
  );
}
