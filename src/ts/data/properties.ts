export type PropertyKind = "verkauf" | "vermietung";

export interface Property {
  id: string;
  title: string;
  city: string;
  region: string;
  price: string;
  priceValue: number;
  kind: PropertyKind;
  status: "Neu" | "Exklusiv" | "Reserviert" | "Vorab";
  rooms: number;
  livingArea: number;
  lotArea?: number;
  image: string;
  tag: "Villa" | "Loft" | "Haus" | "Penthouse" | "Altbau";
}

const img = (id: string, w = 1200, h = 1500) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;

export const PROPERTIES: Property[] = [
  {
    id: "villa-schwanenweg",
    title: "Villa am Schwanenweg",
    city: "Starnberg",
    region: "Bayern",
    price: "€ 3.290.000",
    priceValue: 3290000,
    kind: "verkauf",
    status: "Exklusiv",
    rooms: 7,
    livingArea: 342,
    lotArea: 1240,
    tag: "Villa",
    image: img("1600585154340-be6161a56a0c"),
  },
  {
    id: "loft-spreeblick",
    title: "Loft Spreeblick",
    city: "Berlin",
    region: "Mitte",
    price: "€ 4.200 / Mt.",
    priceValue: 4200,
    kind: "vermietung",
    status: "Neu",
    rooms: 3,
    livingArea: 148,
    tag: "Loft",
    image: img("1600607687939-ce8a6c25118c"),
  },
  {
    id: "penthouse-alster",
    title: "Penthouse Alsterhorizont",
    city: "Hamburg",
    region: "Rotherbaum",
    price: "€ 2.450.000",
    priceValue: 2450000,
    kind: "verkauf",
    status: "Neu",
    rooms: 5,
    livingArea: 212,
    tag: "Penthouse",
    image: img("1512917774080-9991f1c4c750"),
  },
  {
    id: "altbau-kaiserplatz",
    title: "Altbau Kaiserplatz",
    city: "Frankfurt",
    region: "Westend",
    price: "€ 3.850 / Mt.",
    priceValue: 3850,
    kind: "vermietung",
    status: "Exklusiv",
    rooms: 4,
    livingArea: 172,
    tag: "Altbau",
    image: img("1570129477492-45c003edd2be"),
  },
  {
    id: "haus-lichtfalte",
    title: "Haus Lichtfalte",
    city: "München",
    region: "Bogenhausen",
    price: "€ 4.180.000",
    priceValue: 4180000,
    kind: "verkauf",
    status: "Vorab",
    rooms: 8,
    livingArea: 389,
    lotArea: 980,
    tag: "Haus",
    image: img("1613490493576-7fde63acd811"),
  },
  {
    id: "loft-hafenstadt",
    title: "Loft Hafenstadt",
    city: "Düsseldorf",
    region: "Medienhafen",
    price: "€ 5.900 / Mt.",
    priceValue: 5900,
    kind: "vermietung",
    status: "Reserviert",
    rooms: 4,
    livingArea: 198,
    tag: "Loft",
    image: img("1600566753190-17f0baa2a6c3"),
  },
  {
    id: "villa-rebland",
    title: "Villa Rebland",
    city: "Baden-Baden",
    region: "Schwarzwald",
    price: "€ 6.100.000",
    priceValue: 6100000,
    kind: "verkauf",
    status: "Exklusiv",
    rooms: 9,
    livingArea: 512,
    lotArea: 3200,
    tag: "Villa",
    image: img("1564013799919-ab600027ffc6"),
  },
  {
    id: "penthouse-rheinkontur",
    title: "Penthouse Rheinkontur",
    city: "Köln",
    region: "Rheinauhafen",
    price: "€ 8.200 / Mt.",
    priceValue: 8200,
    kind: "vermietung",
    status: "Neu",
    rooms: 5,
    livingArea: 244,
    tag: "Penthouse",
    image: img("1600596542815-ffad4c1539a9"),
  },
  {
    id: "haus-waldweg",
    title: "Haus Waldweg",
    city: "Stuttgart",
    region: "Degerloch",
    price: "€ 1.980.000",
    priceValue: 1980000,
    kind: "verkauf",
    status: "Neu",
    rooms: 6,
    livingArea: 268,
    lotArea: 820,
    tag: "Haus",
    image: img("1576941089067-2de3c901e126"),
  },
];
