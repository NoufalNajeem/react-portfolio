export type AppIntegration = {
  id: string;
  name: string;
  category: string;
  description: string;
  /** Brand color matched to the app's real icon & card theme */
  color: string;
  /** Path to the real app icon in /public/media/apps */
  iconImage?: string;
};

export const APPS: AppIntegration[] = [
  {
    id: "yotpo",
    name: "Yotpo Reviews",
    category: "Reviews",
    description: "Verified photo reviews, star ratings & UGC widgets styled to theme.",
    color: "#5C7CFA",
    iconImage: "/media/apps/yotpo.png",
  },
  {
    id: "yalla",
    name: "Yalla Loyalty",
    category: "Loyalty",
    description: "Points, VIP tiers & reward redemption tailored for regional stores.",
    color: "#F2A007",
  },
  {
    id: "smile",
    name: "Smile.io",
    category: "Loyalty",
    description: "Loyalty points, referrals & custom reward launcher flows.",
    color: "#FCC10C",
    iconImage: "/media/apps/smile.png",
  },
  {
    id: "fast-simon",
    name: "Fast Simon",
    category: "Search & Filters",
    description: "Instant AI search, faceted collection filters & merchandising.",
    color: "#F04444",
    iconImage: "/media/apps/fast-simon.png",
  },
  {
    id: "search-discovery",
    name: "Search & Discovery",
    category: "Search & Filters",
    description: "Native Shopify filtering, synonyms & related product rules.",
    color: "#8B7BFF",
    iconImage: "/media/apps/search-discovery.png",
  },
  {
    id: "afterpay",
    name: "Afterpay",
    category: "Payments",
    description: "BNPL checkout setup & on-site installment messaging.",
    color: "#8DFCE0",
    iconImage: "/media/apps/afterpay.png",
  },
  {
    id: "shipx",
    name: "ShipX",
    category: "Shipping & Tracking",
    description: "Automated shipping rates, label sync & fulfillment rules.",
    color: "#CBD5E1",
    iconImage: "/media/apps/shipx.png",
  },
  {
    id: "aftership",
    name: "AfterShip",
    category: "Shipping & Tracking",
    description: "Branded order tracking pages & proactive delivery alerts.",
    color: "#FF6B2B",
    iconImage: "/media/apps/aftership.png",
  },
  {
    id: "aramex",
    name: "Aramex",
    category: "Shipping & Tracking",
    description: "Middle East courier integration, AWB generation & COD flows.",
    color: "#F04438",
    iconImage: "/media/apps/aramex.png",
  },
  {
    id: "shiprocket",
    name: "Shiprocket",
    category: "Shipping & Tracking",
    description: "Multi-carrier shipping, NDR & Indian pin-code serviceability.",
    color: "#8E6BFF",
    iconImage: "/media/apps/shiprocket.png",
  },
  {
    id: "swym",
    name: "Swym Wishlist Plus",
    category: "Wishlist",
    description: "Save-for-later wishlists & back-in-stock shopper alerts.",
    color: "#90CA49",
    iconImage: "/media/apps/swym.png",
  },
  {
    id: "wishlist-king",
    name: "Wishlist King",
    category: "Wishlist",
    description: "Theme-matched wishlist drawers & multi-list customer syncing.",
    color: "#ECEEDF",
    iconImage: "/media/apps/wishlist-king.png",
  },
  {
    id: "shopify-forms",
    name: "Shopify Forms",
    category: "Forms & Widgets",
    description: "Lead capture popups & inline forms synced to customer tags.",
    color: "#DC6CFF",
    iconImage: "/media/apps/shopify-forms.png",
  },
  {
    id: "ocean-widget",
    name: "Ocean Widget",
    category: "Forms & Widgets",
    description: "Custom storefront widgets & interactive floating utility bars.",
    color: "#22C55E",
    iconImage: "/media/apps/ocean-widget.png",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "AI",
    description: "AI product copy, storefront assistants & workflow automation.",
    color: "#10A37F",
    iconImage: "/media/apps/chatgpt.png",
  },
  {
    id: "claude",
    name: "Claude",
    category: "AI",
    description: "AI-assisted Liquid coding, store tooling & smart workflows.",
    color: "#D97757",
    iconImage: "/media/apps/claude.png",
  },
  {
    id: "klaviyo",
    name: "Klaviyo",
    category: "Marketing",
    description: "Abandoned cart flows, segmented campaigns & back-in-stock.",
    color: "#EFEAE3",
    iconImage: "/media/apps/klaviyo.png",
  },
  {
    id: "shopify-flow",
    name: "Shopify Flow",
    category: "Automation",
    description: "Automated order tagging, inventory alerts & B2B triggers.",
    color: "#C4EB24",
    iconImage: "/media/apps/shopify-flow.png",
  },
];
