export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  age: string;
  tag?: string;
};

export const CATEGORY_OPTIONS = [
  "LEGO®",
  "Pokémon",
  "Funko Pop",
  "Labubu",
  "Knuffels",
  "Squishy",
  "Poppen",
  "Sleutelhangers",
  "Verrassingspakketten",
] as const;

export const AGE_OPTIONS = [
  "0 – 2 jaar",
  "3 – 5 jaar",
  "6 – 8 jaar",
  "9 – 12 jaar",
  "12+ jaar",
  "Volwassenen",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "dumpling-sleutelhanger",
    name: "Dumpling Sleutelhanger",
    price: 3.99,
    image: "/images/hero-dumpling.png",
    category: "Sleutelhangers",
    age: "6 – 8 jaar",
    tag: "Nieuw",
  },
  {
    id: "knuffel-sleutelhanger",
    name: "Knuffel Sleutelhanger",
    price: 6.99,
    image: "/images/products/knuffel-sleutelhanger.png",
    category: "Sleutelhangers",
    age: "3 – 5 jaar",
    tag: "Trend",
  },
  {
    id: "lego-technic-nasa",
    name: "LEGO® Technic NASA Raket",
    price: 59.99,
    image: "/images/products/lego-technic-nasa.png",
    category: "LEGO®",
    age: "9 – 12 jaar",
    tag: "Populair",
  },
  {
    id: "lego-classic-stenenmix",
    name: "LEGO® Classic Stenenmix",
    price: 29.99,
    oldPrice: 34.99,
    image: "/images/categories/lego.png",
    category: "LEGO®",
    age: "6 – 8 jaar",
    tag: "Actie",
  },
  {
    id: "lego-duplo-set",
    name: "LEGO® DUPLO Startset",
    price: 24.99,
    image: "/images/categories/lego.png",
    category: "LEGO®",
    age: "0 – 2 jaar",
  },
  {
    id: "pokemon-booster",
    name: "Pokémon TCG Booster",
    price: 4.99,
    image: "/images/categories/pokemon.png",
    category: "Pokémon",
    age: "6 – 8 jaar",
    tag: "Populair",
  },
  {
    id: "pokemon-jubileum-box",
    name: "Pokémon 30 Jubileum Box",
    price: 39.99,
    image: "/images/categories/pokemon.png",
    category: "Pokémon",
    age: "9 – 12 jaar",
    tag: "Nieuw",
  },
  {
    id: "funko-max-verstappen",
    name: "Funko Pop Max Verstappen",
    price: 16.99,
    image: "/images/categories/max-verstappen.png",
    category: "Funko Pop",
    age: "12+ jaar",
    tag: "Fanshop",
  },
  {
    id: "funko-mystery",
    name: "Funko Pop Mystery Figure",
    price: 12.99,
    image: "/images/categories/max-verstappen.png",
    category: "Funko Pop",
    age: "12+ jaar",
  },
  {
    id: "labubu-blindbox",
    name: "Labubu Blind Box",
    price: 14.99,
    image: "/images/categories/labubu.png",
    category: "Labubu",
    age: "12+ jaar",
    tag: "Trend",
  },
  {
    id: "labubu-beach",
    name: "Labubu Beach Edition",
    price: 19.99,
    image: "/images/categories/labubu.png",
    category: "Labubu",
    age: "12+ jaar",
  },
  {
    id: "baby-beau-pop",
    name: "Baby Beau Pop",
    price: 14.99,
    image: "/images/products/baby-beau-pop.png",
    category: "Poppen",
    age: "0 – 2 jaar",
    tag: "Nieuw",
  },
  {
    id: "pizza-squishy",
    name: "Pizza Squishy",
    price: 2.99,
    image: "/images/products/pizza-squishy.png",
    category: "Squishy",
    age: "3 – 5 jaar",
    tag: "Actie",
  },
  {
    id: "squishy-mega-pack",
    name: "Squishy Mega Pack",
    price: 9.99,
    image: "/images/products/pizza-squishy.png",
    category: "Squishy",
    age: "6 – 8 jaar",
  },
  {
    id: "valentijn-knuffel",
    name: "Valentijn Knuffel",
    price: 9.99,
    image: "/images/products/valentijn-knuffel.png",
    category: "Knuffels",
    age: "3 – 5 jaar",
    tag: "Cadeau",
  },
  {
    id: "knuffel-hond",
    name: "Knuffel Hond XL",
    price: 12.99,
    image: "/images/products/valentijn-knuffel.png",
    category: "Knuffels",
    age: "0 – 2 jaar",
  },
  {
    id: "verrassingspakket-100g",
    name: "Verrassingspakket 100g",
    price: 2.79,
    image: "/images/mystery-pakketten.png",
    category: "Verrassingspakketten",
    age: "Volwassenen",
    tag: "Bestseller",
  },
  {
    id: "verrassingspakket-xl",
    name: "Mystery Pakket XL",
    price: 24.99,
    image: "/images/mystery-pakketten.png",
    category: "Verrassingspakketten",
    age: "Volwassenen",
  },
];

export const formatPrice = (n: number): string => `€${n.toFixed(2).replace(".", ",")}`;

export type SortKey = "relevantie" | "prijs-op" | "prijs-af" | "nieuw";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevantie", label: "Relevantie" },
  { value: "prijs-op", label: "Prijs: laag - hoog" },
  { value: "prijs-af", label: "Prijs: hoog - laag" },
  { value: "nieuw", label: "Nieuwste" },
];

export function sortProducts(list: Product[], sort?: SortKey): Product[] {
  const copy = [...list];
  switch (sort) {
    case "prijs-op":
      return copy.sort((a, b) => a.price - b.price);
    case "prijs-af":
      return copy.sort((a, b) => b.price - a.price);
    case "nieuw":
      return copy.reverse();
    case "relevantie":
    default:
      return copy;
  }
}
