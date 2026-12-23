import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";

export type FaqItem = {
  id: string;
  question: string;
  /** Plain answer; optional React-friendly parts handled in the UI for links. */
  answer: string;
  /** When set, UI appends a link to this path after the answer. */
  link?: { to: "/retourbeleid" | "/assortiment"; label: string };
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "verzending",
    question: "Hoeveel kost verzending?",
    answer: `Bestellingen vanaf €${FREE_SHIPPING_THRESHOLD} hebben gratis verzending. Daaronder zie je de verzendkosten in de checkout voordat je betaalt.`,
  },
  {
    id: "ophalen",
    question: "Kan ik gratis ophalen in de winkel?",
    answer:
      "Ja, je kunt gratis ophalen bij De Blije Knip, Heiligeweg 95B in Krommenie.",
  },
  {
    id: "webshop-winkel",
    question: "Is de webshop hetzelfde als de winkel?",
    answer:
      "Niet altijd. Online zie je een selectie; in de winkel vind je vaak nóg meer. Het assortiment wisselt wekelijks.",
  },
  {
    id: "retour",
    question: "Hoe werkt retourneren?",
    answer:
      "Meestal binnen 14 dagen, product ongebruikt en in originele staat. Mail eerst naar deblijeknip@hotmail.com. Kosteloos inleveren in de winkel; retour per post is voor eigen rekening.",
    link: { to: "/retourbeleid", label: "Lees het retourbeleid" },
  },
  {
    id: "leeftijden",
    question: "Voor welke leeftijden hebben jullie speelgoed?",
    answer:
      "Van baby tot volwassenen — jong én oud. In het assortiment kun je filteren op leeftijd.",
    link: { to: "/assortiment", label: "Bekijk assortiment" },
  },
  {
    id: "contact",
    question: "Wat zijn de openingstijden en hoe bereik ik jullie?",
    answer:
      "Maandag 12:00–18:00, dinsdag tot vrijdag 10:00–18:00, zaterdag 10:00–17:00, zondag gesloten. Mail: deblijeknip@hotmail.com. Adres: Heiligeweg 95B, 1561 DG Krommenie.",
  },
];
