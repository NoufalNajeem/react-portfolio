import type { IconType } from "react-icons";
import { SiAfterpay, SiAftership, SiClaude, SiShopify } from "react-icons/si";

export type AppIntegration = {
  id: string;
  name: string;
  category: string;
  color: string;
  icon?: IconType;
  /** fallback glyph when no brand icon is available */
  monogram: string;
};

export const APPS: AppIntegration[] = [
  { id: "yotpo", name: "Yotpo Reviews", category: "Reviews", color: "#0CB296", monogram: "Y" },
  { id: "yalla", name: "Yalla Loyalty", category: "Loyalty", color: "#F2A007", monogram: "Y" },
  { id: "smile", name: "Smile.io", category: "Loyalty", color: "#7C3AED", monogram: "S" },
  { id: "fast-simon", name: "Fast Simon", category: "Search & Filters", color: "#2563EB", monogram: "F" },
  { id: "search-discovery", name: "Search & Discovery", category: "Search & Filters", color: "#5C6AC4", icon: SiShopify, monogram: "S" },
  { id: "afterpay", name: "Afterpay", category: "Payments", color: "#B2FCE4", icon: SiAfterpay, monogram: "A" },
  { id: "shipx", name: "ShipX", category: "Shipping & Tracking", color: "#1D4ED8", monogram: "S" },
  { id: "aftership", name: "AfterShip", category: "Shipping & Tracking", color: "#4F46E5", icon: SiAftership, monogram: "A" },
  { id: "aramex", name: "Aramex", category: "Shipping & Tracking", color: "#E4002B", monogram: "A" },
  { id: "shiprocket", name: "Shiprocket", category: "Shipping & Tracking", color: "#6D28D9", monogram: "S" },
  { id: "swym", name: "Swym Wishlist Plus", category: "Wishlist", color: "#F43F5E", monogram: "S" },
  { id: "wishlist-king", name: "Wishlist King", category: "Wishlist", color: "#FB7185", monogram: "W" },
  { id: "shopify-forms", name: "Shopify Forms", category: "Forms & Widgets", color: "#8CC63F", icon: SiShopify, monogram: "F" },
  { id: "ocean-widget", name: "Ocean Widget", category: "Forms & Widgets", color: "#0EA5E9", monogram: "O" },
  { id: "chatgpt", name: "ChatGPT", category: "AI", color: "#10A37F", monogram: "C" },
  { id: "claude", name: "Claude", category: "AI", color: "#CC785C", icon: SiClaude, monogram: "C" },
  { id: "klaviyo", name: "Klaviyo", category: "Marketing", color: "#111827", monogram: "K" },
  { id: "shopify-flow", name: "Shopify Flow", category: "Automation", color: "#5C6AC4", icon: SiShopify, monogram: "F" },
];
