export type GoogleReview = {
  name: string;
  rating: number;
  when: string;
  text: string;
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Erna Schouten",
    rating: 5,
    when: "6 maanden geleden",
    text: "Fijne winkel met veel keuze en super vriendelijke eigenaren die me goed hebben geholpen :)",
  },
  {
    name: "Damián Carpintero",
    rating: 5,
    when: "6 maanden geleden",
    text: "Geweldige winkel, cadeau gekocht voor mn vader.",
  },
  {
    name: "Rosanne v",
    rating: 5,
    when: "2 maanden geleden",
    text: "Lieve eigenaren en altijd goed geholpen!",
  },
  {
    name: "Armani NL",
    rating: 5,
    when: "6 maanden geleden",
    text: "Leuke speelgoed winkel! 😊",
  },
  {
    name: "Sam Atemian",
    rating: 5,
    when: "8 maanden geleden",
    text: "Huiselijke winkel, super aardige eigenaar en ik heb zoveel goeie dingen uit die veloren pakketjes gekregen.",
  },
  {
    name: "Nick Asbroek",
    rating: 5,
    when: "een maand geleden",
    text: "Een hele leuke winkel aardige mensen en ze hebben alles wat een kind nodig heb het is zelf super goedkoop!",
  },
  {
    name: "Wendy Vreeken",
    rating: 5,
    when: "2 weken geleden",
    text: "Súper leuke winkel! Hele aardige medewerkers ik word altijd goed geholpen. Ik kom regelmatig met mijn jongste dochter voor speelgoed of om pakketjes op te halen heel fijn dat dit kan.",
  },
];

export function getGoogleReviewSummary(): { average: number; count: number } {
  const count = GOOGLE_REVIEWS.length;
  const average =
    count === 0 ? 0 : GOOGLE_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / count;
  return { average, count };
}

export function getFeaturedGoogleReviews(limit = 4): GoogleReview[] {
  return GOOGLE_REVIEWS.filter((r) => r.rating >= 5).slice(0, limit);
}
