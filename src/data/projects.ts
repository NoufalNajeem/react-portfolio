export type ProjectScreen = {
  label: "Homepage" | "PLP" | "PDP";
  src: string;
};

export type Project = {
  id: string;
  name: string;
  subtitle?: string;
  market: string;
  status: "Live" | "In Progress";
  url?: string;
  descriptor: string;
  /** Short 1-line description of what the store sells / brand overview */
  storeSummary: string;
  /** Authentic brand/logo color used on the store name text */
  logoColor: string;
  /** CSS gradient background for fallback / framing */
  gradient: string;
  /** accent used for highlights & tags */
  accent: string;
  /** Real Homepage, PLP, and PDP screenshots from the live store */
  screens?: ProjectScreen[];
};

export const PROJECTS: Project[] = [
  {
    id: "makesy",
    name: "Makesy",
    subtitle: "The Wooden Wick Co",
    market: "United States",
    status: "Live",
    url: "https://makesy.com",
    descriptor: "Online Store 2.0 theme & custom sections",
    storeSummary:
      "Eco-friendly DIY candle making, fragrance oils, wooden wicks, vessels & maker supplies.",
    logoColor: "#E87A3D",
    gradient: "linear-gradient(160deg, #2b1405 0%, #7a3a0a 45%, #e8992a 100%)",
    accent: "#ffb347",
    screens: [
      { label: "Homepage", src: "/media/projects/makesy-home.webp" },
      { label: "PLP", src: "/media/projects/makesy-plp.webp" },
      { label: "PDP", src: "/media/projects/makesy-pdp.webp" },
    ],
  },
  {
    id: "reebok-uae",
    name: "Reebok UAE",
    market: "United Arab Emirates",
    status: "Live",
    url: "https://reebok.ae",
    descriptor: "Storefront build & checkout customization",
    storeSummary:
      "Official UAE Reebok storefront for athletic footwear, Classic heritage drops & training gear.",
    logoColor: "#E41D1B",
    gradient: "linear-gradient(160deg, #0a0a0a 0%, #2a0a0a 55%, #c41616 100%)",
    accent: "#ff4d4d",
    screens: [
      { label: "Homepage", src: "/media/projects/reebok-uae-home.webp" },
      { label: "PLP", src: "/media/projects/reebok-uae-plp.webp" },
      { label: "PDP", src: "/media/projects/reebok-uae-pdp.webp" },
    ],
  },
  {
    id: "malabar",
    name: "Malabar",
    subtitle: "Gold & Diamonds",
    market: "India",
    status: "In Progress",
    descriptor: "Complex page builds & custom sections",
    storeSummary:
      "Fine gold & diamond jewellery storefront with custom editorial page builds and filtering.",
    logoColor: "#E03E8C",
    gradient: "linear-gradient(160deg, #1a0510 0%, #6b083b 45%, #d4a017 100%)",
    accent: "#ffd166",
    screens: [
      { label: "Homepage", src: "/media/projects/malabar-home.webp" },
      { label: "PLP", src: "/media/projects/malabar-plp.webp" },
      { label: "PDP", src: "/media/projects/malabar-pdp.webp" },
    ],
  },
  {
    id: "nuova-casa",
    name: "Nuova Casa",
    subtitle: "Home & Architecture",
    market: "South Africa",
    status: "In Progress",
    descriptor: "Shopify storefront development",
    storeSummary:
      "Contemporary homeware & interior furniture storefront built for the South African market.",
    logoColor: "#CFE8C6",
    gradient: "linear-gradient(160deg, #0c140e 0%, #2f4a35 45%, #a9c9a0 100%)",
    accent: "#cfe8c6",
    screens: [
      { label: "Homepage", src: "/media/projects/nuova-casa-home.webp" },
      { label: "PLP", src: "/media/projects/nuova-casa-plp.webp" },
      { label: "PDP", src: "/media/projects/nuova-casa-pdp.webp" },
    ],
  },
  {
    id: "hz-jewellers",
    name: "HZ Jewellers",
    subtitle: "Harit Zaveri Jewellers",
    market: "India",
    status: "In Progress",
    descriptor: "Shopify theme development",
    storeSummary:
      "Bespoke fine jewellery storefront featuring luxury collection layouts and custom Liquid sections.",
    logoColor: "#E4C875",
    gradient: "linear-gradient(160deg, #060a1a 0%, #142a5c 45%, #c9a84c 100%)",
    accent: "#e4c875",
    screens: [
      { label: "Homepage", src: "/media/projects/hz-jewellers-home.webp" },
      { label: "PLP", src: "/media/projects/hz-jewellers-plp.webp" },
      { label: "PDP", src: "/media/projects/hz-jewellers-pdp.webp" },
    ],
  },
  {
    id: "reebok-ksa",
    name: "Reebok KSA",
    market: "Saudi Arabia",
    status: "Live",
    url: "https://reebok.sa",
    descriptor: "Storefront build & checkout customization",
    storeSummary:
      "Official Saudi Arabia Reebok storefront tailored for regional payments, drops & activewear.",
    logoColor: "#E41D1B",
    gradient: "linear-gradient(160deg, #0a0a0a 0%, #241026 45%, #9c1f5c 100%)",
    accent: "#ff6fa5",
    screens: [
      { label: "Homepage", src: "/media/projects/reebok-ksa-home.webp" },
      { label: "PLP", src: "/media/projects/reebok-ksa-plp.webp" },
      { label: "PDP", src: "/media/projects/reebok-ksa-pdp.webp" },
    ],
  },
  {
    id: "shedavi",
    name: "Shedavi",
    market: "United States",
    status: "Live",
    url: "https://shedavi.com",
    descriptor: "Storefront customization & app integrations",
    storeSummary:
      "Plant-powered hair growth vitamins, scalp elixirs, and holistic curl care products.",
    logoColor: "#CFAA50",
    gradient: "linear-gradient(160deg, #2a120f 0%, #7a2e1f 45%, #d97a4a 100%)",
    accent: "#f29a6b",
    screens: [
      { label: "Homepage", src: "/media/projects/shedavi-home.webp" },
      { label: "PLP", src: "/media/projects/shedavi-plp.webp" },
      { label: "PDP", src: "/media/projects/shedavi-pdp.webp" },
    ],
  },
  {
    id: "napa-fragrance",
    name: "Napa Fragrance",
    market: "United States",
    status: "Live",
    url: "https://napafragrance.com",
    descriptor: "Theme development & performance optimization",
    storeSummary:
      "Luxury home perfumery, artisan candles, diffusers & scent experiences inspired by Napa Valley.",
    logoColor: "#E8D8BE",
    gradient: "linear-gradient(160deg, #150a2a 0%, #4b1f7a 45%, #b07bdb 100%)",
    accent: "#c79bff",
    screens: [
      { label: "Homepage", src: "/media/projects/napa-fragrance-home.webp" },
      { label: "PLP", src: "/media/projects/napa-fragrance-plp.webp" },
      { label: "PDP", src: "/media/projects/napa-fragrance-pdp.webp" },
    ],
  },
];
