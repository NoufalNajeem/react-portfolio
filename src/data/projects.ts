export type Project = {
  id: string;
  name: string;
  subtitle?: string;
  market: string;
  status: "Live" | "In Progress";
  url?: string;
  descriptor: string;
  /** CSS gradient background for the poster art */
  gradient: string;
  /** accent used for the title glow / tag */
  accent: string;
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
    gradient: "linear-gradient(160deg, #2b1405 0%, #7a3a0a 45%, #e8992a 100%)",
    accent: "#ffb347",
  },
  {
    id: "shedavi",
    name: "Shedavi",
    market: "United States",
    status: "Live",
    url: "https://shedavi.com",
    descriptor: "Storefront customization & app integrations",
    gradient: "linear-gradient(160deg, #2a120f 0%, #7a2e1f 45%, #d97a4a 100%)",
    accent: "#f29a6b",
  },
  {
    id: "napa-fragrance",
    name: "Napa Fragrance",
    market: "United States",
    status: "Live",
    url: "https://napafragrance.com",
    descriptor: "Theme development & performance optimization",
    gradient: "linear-gradient(160deg, #150a2a 0%, #4b1f7a 45%, #b07bdb 100%)",
    accent: "#c79bff",
  },
  {
    id: "reebok-uae",
    name: "Reebok UAE",
    market: "United Arab Emirates",
    status: "Live",
    url: "https://reebok.ae",
    descriptor: "Storefront build & checkout customization",
    gradient: "linear-gradient(160deg, #0a0a0a 0%, #2a0a0a 55%, #c41616 100%)",
    accent: "#ff4d4d",
  },
  {
    id: "reebok-ksa",
    name: "Reebok KSA",
    market: "Saudi Arabia",
    status: "Live",
    url: "https://reebok.sa",
    descriptor: "Storefront build & checkout customization",
    gradient: "linear-gradient(160deg, #0a0a0a 0%, #241026 45%, #9c1f5c 100%)",
    accent: "#ff6fa5",
  },
  {
    id: "malabar",
    name: "Malabar",
    market: "India",
    status: "In Progress",
    descriptor: "Complex page builds & custom sections",
    gradient: "linear-gradient(160deg, #1a0e05 0%, #5c2a0a 45%, #d4a017 100%)",
    accent: "#ffd166",
  },
  {
    id: "hz-jewellers",
    name: "HZ Jewellers",
    market: "India",
    status: "In Progress",
    descriptor: "Shopify theme development",
    gradient: "linear-gradient(160deg, #060a1a 0%, #142a5c 45%, #c9a84c 100%)",
    accent: "#e4c875",
  },
  {
    id: "nuova-casa",
    name: "Nuova Casa",
    market: "South Africa",
    status: "In Progress",
    descriptor: "Shopify storefront development",
    gradient: "linear-gradient(160deg, #0c140e 0%, #2f4a35 45%, #a9c9a0 100%)",
    accent: "#cfe8c6",
  },
];
