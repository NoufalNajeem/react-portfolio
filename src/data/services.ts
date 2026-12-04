import type { IconType } from "react-icons";
import {
  FiShoppingBag,
  FiTool,
  FiCreditCard,
  FiGrid,
  FiTag,
  FiZap,
  FiShoppingCart,
  FiTrendingUp,
  FiBriefcase,
} from "react-icons/fi";

export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  code?: string;
  icon: IconType;
  /** vivid, unique-per-card neon gradient */
  gradient: string;
  glow: string;
};

export const SERVICES: Service[] = [
  {
    id: "store-creation",
    title: "Store creation from scratch",
    description:
      "New Shopify stores built end to end: theme setup, custom sections and templates, products, collections, markets and launch.",
    tags: ["Liquid", "Theme development", "Go-live"],
    icon: FiShoppingBag,
    gradient: "radial-gradient(120% 120% at 20% 15%, #1fd0ff 0%, #0a2a4a 55%, #060a14 100%)",
    glow: "#3fd4ff",
  },
  {
    id: "store-maintenance",
    title: "Store maintenance",
    description:
      "Ongoing support for live stores: theme fixes, new sections, app updates and API version upgrades so nothing breaks.",
    tags: ["Theme updates", "Bug fixes", "API upgrades"],
    icon: FiTool,
    gradient: "radial-gradient(120% 120% at 20% 15%, #28e0a4 0%, #0a3a2e 55%, #06140f 100%)",
    glow: "#3dffc0",
  },
  {
    id: "payment-integration",
    title: "Payment integration",
    description:
      "Payment and buy-now-pay-later options set up and tested at checkout, with on-site messaging on product and cart pages.",
    tags: ["Afterpay", "Checkout"],
    icon: FiCreditCard,
    gradient: "radial-gradient(120% 120% at 20% 15%, #ffb224 0%, #4a2e0a 55%, #140d06 100%)",
    glow: "#ffcf6b",
  },
  {
    id: "app-integration",
    title: "App integration",
    description:
      "Third-party apps installed, configured and styled to match the theme, plus custom apps built with React and Node.js when nothing fits.",
    tags: ["React", "Node.js", "Third-party apps"],
    icon: FiGrid,
    gradient: "radial-gradient(120% 120% at 20% 15%, #a855f7 0%, #32124a 55%, #110816 100%)",
    glow: "#c98bff",
  },
  {
    id: "discounts",
    title: "Discounts",
    description:
      "Tiered, bundle and conditional discounts built as Shopify Functions, including migrations from retired Shopify Scripts.",
    tags: ["Discount Functions", "Scripts migration"],
    code: "cart.lines.discounts.generate.run",
    icon: FiTag,
    gradient: "radial-gradient(120% 120% at 20% 15%, #ff3d9a 0%, #4a0a30 55%, #140610 100%)",
    glow: "#ff7ab8",
  },
  {
    id: "performance",
    title: "Performance optimization",
    description:
      "Faster pages and better conversion through theme and app cleanup, image and script loading, and Shopify SEO.",
    tags: ["Core Web Vitals", "Shopify SEO", "UX"],
    icon: FiZap,
    gradient: "radial-gradient(120% 120% at 20% 15%, #baff29 0%, #2e3a0a 55%, #0e1406 100%)",
    glow: "#d4ff7a",
  },
  {
    id: "checkout-extensions",
    title: "Checkout and account extensions",
    description:
      "Checkout UI extensions and customer account extensions: blocks, banners, fields, order actions and full pages.",
    tags: ["Checkout Extensibility", "Customer Accounts", "Polaris"],
    code: "purchase.checkout.*  ·  customer-account.*",
    icon: FiShoppingCart,
    gradient: "radial-gradient(120% 120% at 20% 15%, #4d7dff 0%, #0a1a4a 55%, #060a14 100%)",
    glow: "#8aa9ff",
  },
  {
    id: "upsell",
    title: "Upsell and cross-sell",
    description:
      "Product recommendations, frequently-bought-together bundles, cart and checkout offers and post-purchase upsells that raise order value.",
    tags: ["Recommendations", "Bundles", "Checkout offers"],
    icon: FiTrendingUp,
    gradient: "radial-gradient(120% 120% at 20% 15%, #ff7a33 0%, #4a1f0a 55%, #140b06 100%)",
    glow: "#ffa366",
  },
  {
    id: "b2b",
    title: "B2B and wholesale",
    description:
      "Company accounts, catalogs and price lists, quantity rules, volume pricing and payment terms for wholesale buyers.",
    tags: ["Shopify B2B", "Price lists", "Payment terms"],
    icon: FiBriefcase,
    gradient: "radial-gradient(120% 120% at 20% 15%, #2dd4bf 0%, #0a3a3a 55%, #061414 100%)",
    glow: "#6be8db",
  },
];
