import { createFileRoute, Link } from "@tanstack/react-router";
import { PolicyPageShell, PolicySection } from "@/components/policy-page";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PolicyPageShell title="Privacybeleid">
      <p>
        De Blije Knip respecteert je privacy. In dit privacybeleid leggen we
        kort uit welke gegevens we verwerken en waarom.
      </p>

      <PolicySection title="Verantwoordelijke">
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

      <PolicySection title="Welke gegevens verwerken we?">
        <p>Afhankelijk van hoe je de webshop gebruikt, kunnen we verwerken:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Gegevens voor bestellingen (naam, adres, e-mail, telefoon)</li>
          <li>Je e-mailadres als je je inschrijft voor de nieuwsbrief</li>
          <li>Contactgegevens als je ons een vraag stelt</li>
          <li>Technische gegevens die nodig zijn om de website te laten werken (zoals cookies of vergelijkbare technieken)</li>
        </ul>
      </PolicySection>

      <PolicySection title="Waarom verwerken we gegevens?">
        <ul className="list-disc space-y-1 pl-5">
          <li>Om bestellingen te verwerken en te leveren of klaar te zetten voor ophalen</li>
          <li>Om je de nieuwsbrief te sturen met acties, nieuw speelgoed en extra’s, als je je daarvoor inschrijft</li>
          <li>Voor klantenservice</li>
          <li>Om te voldoen aan wettelijke verplichtingen (bijvoorbeeld administratie)</li>
        </ul>
      </PolicySection>

      <PolicySection title="Betaling en orderverwerking">
        <p>
          Onze webshop gebruikt een beveiligde betaal- en checkoutpartner voor
          winkelwagen, betaling en orderverwerking. Die partner verwerkt
          daarbij persoonsgegevens als verwerker namens ons, binnen een
          beveiligde omgeving.
        </p>
      </PolicySection>

      <PolicySection title="Bewaartermijn">
        <p>
          We bewaren gegevens niet langer dan nodig voor het doel waarvoor ze
          zijn verzameld, of zolang de wet dat van ons vraagt (bijvoorbeeld
          fiscale bewaarplicht).
        </p>
      </PolicySection>

      <PolicySection title="Jouw rechten">
        <p>
          Je hebt onder meer recht op inzage, correctie en verwijdering van je
          gegevens, voor zover de wet dat toestaat. Neem daarvoor contact met
          ons op via de winkel of via{" "}
          <a
            href="mailto:deblijeknip@hotmail.com"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            deblijeknip@hotmail.com
          </a>
          .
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
          </Link>{" "}
          en{" "}
          <Link
            to="/retourbeleid"
            className="font-bold text-brand-green underline-offset-2 hover:underline"
          >
            retourbeleid
          </Link>
          .
        </p>
      </PolicySection>
    </PolicyPageShell>
  );
}
