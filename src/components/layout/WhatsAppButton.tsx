"use client";

import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "917510252466"; // +91 75102 52466
const WHATSAPP_MESSAGE =
  "Hi Noufal, I checked out your portfolio and wanted to talk about a Shopify project.";

export default function WhatsAppButton() {
  return (
    <span className="btn-bob fixed bottom-6 right-6 z-[60] inline-block">
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          WHATSAPP_MESSAGE
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full text-foreground/90 shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-transform hover:scale-110"
        style={{
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.14) 0%, rgba(20,13,18,0.35) 70%)",
          backdropFilter: "blur(16px) saturate(140%)",
          WebkitBackdropFilter: "blur(16px) saturate(140%)",
          border: "1px solid rgba(245,242,243,0.22)",
        }}
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full opacity-40 animate-ping"
          style={{ backgroundColor: "rgba(245,242,243,0.18)" }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 45%)",
          }}
        />
        <FaWhatsapp className="relative h-7 w-7" aria-hidden />
      </a>
    </span>
  );
}
