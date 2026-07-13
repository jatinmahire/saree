export type Fabric =
  | "Banarasi silk"
  | "Georgette"
  | "Bandhani"
  | "Chiffon"
  | "Cotton silk"
  | "Organza";

export type Occasion = "Wedding" | "Festive" | "Party" | "Daily wear";

export type Saree = {
  id: string;
  name: string;
  fabric: Fabric;
  occasion: Occasion;
  price: number; // in rupees
  mrp: number; // original price, for showing discount
  // The two silk colours used to render the swatch: the body of the
  // saree and its pallu / border. Replace `photo` with a real image
  // path (put files in /public/sarees/) and it will be shown instead.
  body: string;
  pallu: string;
  photo?: string;
  blousePiece: boolean;
  length: string;
  description: string;
};

export const sarees: Saree[] = [
  {
    id: "rani-kanjeevaram-silk",
    name: "Rani Pink Wedding Silk",
    fabric: "Banarasi silk",
    occasion: "Wedding",
    price: 4499,
    mrp: 5999,
    body: "#B01E5A",
    pallu: "#7A1238",
    blousePiece: true,
    length: "6.3 m with blouse piece",
    description:
      "Deep rani pink silk with a woven zari pallu — the classic Surat bridal drape. Heavy gold border along the full length, paired with a matching brocade blouse piece.",
  },
  {
    id: "morpichh-banarasi",
    name: "Morpichh Banarasi",
    fabric: "Banarasi silk",
    occasion: "Wedding",
    price: 5299,
    mrp: 6999,
    body: "#0E5B58",
    pallu: "#083D3B",
    blousePiece: true,
    length: "6.3 m with blouse piece",
    description:
      "Peacock-feather green Banarasi with all-over zari butis and a temple border. A saree that gets noticed at every wedding in the season.",
  },
  {
    id: "kesariya-bandhani",
    name: "Kesariya Bandhani",
    fabric: "Bandhani",
    occasion: "Festive",
    price: 2199,
    mrp: 2899,
    body: "#D4691E",
    pallu: "#9E1B32",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Traditional Gujarati bandhani in saffron with a maroon border, hand-tied dots across the full body. Light to wear, made for garba nights and festive mornings.",
  },
  {
    id: "gulabi-georgette",
    name: "Gulabi Evening Georgette",
    fabric: "Georgette",
    occasion: "Party",
    price: 1799,
    mrp: 2399,
    body: "#D96C8E",
    pallu: "#8E2C4F",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Soft rose georgette with a sequinned border that catches the light as you move. Drapes easily and stays crisp through a long evening.",
  },
  {
    id: "nilambari-chiffon",
    name: "Nilambari Chiffon",
    fabric: "Chiffon",
    occasion: "Party",
    price: 1499,
    mrp: 1999,
    body: "#2C4A8A",
    pallu: "#16255C",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Midnight blue chiffon with a slim silver border. Feather-light, elegant, and easy to manage — a favourite for receptions.",
  },
  {
    id: "shwet-organza",
    name: "Shwet Pearl Organza",
    fabric: "Organza",
    occasion: "Party",
    price: 2499,
    mrp: 3299,
    body: "#EDE6DA",
    pallu: "#C9A227",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Pearl-white organza with a gold woven border and delicate floral embroidery on the pallu. Crisp, translucent, and quietly rich.",
  },
  {
    id: "madhubani-cotton-silk",
    name: "Madhubani Cotton Silk",
    fabric: "Cotton silk",
    occasion: "Daily wear",
    price: 1299,
    mrp: 1699,
    body: "#A64B2A",
    pallu: "#5C2E1D",
    blousePiece: true,
    length: "6.3 m with blouse piece",
    description:
      "Warm terracotta cotton silk with a printed folk-art pallu. Breathes like cotton, falls like silk — made for every day.",
  },
  {
    id: "mehendi-cotton-silk",
    name: "Mehendi Office Drape",
    fabric: "Cotton silk",
    occasion: "Daily wear",
    price: 1199,
    mrp: 1599,
    body: "#6B7C3A",
    pallu: "#3E4A1E",
    blousePiece: false,
    length: "5.5 m",
    description:
      "Mehendi green cotton silk with a thin gold selvedge border. Understated and comfortable for long days, with no fuss in the drape.",
  },
  {
    id: "raat-rani-georgette",
    name: "Raat Rani Black Georgette",
    fabric: "Georgette",
    occasion: "Party",
    price: 1899,
    mrp: 2499,
    body: "#241E2A",
    pallu: "#B01E5A",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Jet black georgette lifted by a rani pink satin border. Named after the night-blooming jasmine — best worn after sunset.",
  },
  {
    id: "haldi-bandhani",
    name: "Haldi Ceremony Bandhani",
    fabric: "Bandhani",
    occasion: "Festive",
    price: 1999,
    mrp: 2599,
    body: "#E3A81C",
    pallu: "#B33A1E",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Turmeric yellow bandhani with a rust border — the traditional choice for haldi and pujas. Hand-tied in Kutch, finished in Surat.",
  },
  {
    id: "jaam-banarasi",
    name: "Jamun Banarasi Silk",
    fabric: "Banarasi silk",
    occasion: "Wedding",
    price: 4799,
    mrp: 6299,
    body: "#4A1E52",
    pallu: "#2C0F33",
    blousePiece: true,
    length: "6.3 m with blouse piece",
    description:
      "Deep jamun purple silk with silver zari paisleys and a broad woven pallu. Regal without being loud.",
  },
  {
    id: "sindoori-chiffon",
    name: "Sindoori Red Chiffon",
    fabric: "Chiffon",
    occasion: "Festive",
    price: 1599,
    mrp: 2099,
    body: "#C0261B",
    pallu: "#821511",
    blousePiece: true,
    length: "5.5 m with blouse piece",
    description:
      "Bright sindoor red chiffon with a self-tone border and gold piping. The saree every wardrobe reaches for on festival mornings.",
  },
];

export const fabrics: Fabric[] = [
  "Banarasi silk",
  "Georgette",
  "Bandhani",
  "Chiffon",
  "Cotton silk",
  "Organza",
];

export const occasions: Occasion[] = ["Wedding", "Festive", "Party", "Daily wear"];

export function getSaree(id: string): Saree | undefined {
  return sarees.find((s) => s.id === id);
}

export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}
