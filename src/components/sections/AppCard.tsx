import type { AppIntegration } from "@/data/apps";

function AppBrandIcon({
  app,
  className,
}: {
  app: AppIntegration;
  className: string;
}) {
  if (app.icon) {
    const Icon = app.icon;
    return <Icon className={className} style={{ color: app.color }} aria-hidden />;
  }

  // Distinct brand-inspired vector marks for Shopify apps without simple-icons entries
  switch (app.id) {
    case "yotpo":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M16 4l3.2 6.8 7.5 1-5.5 5.2 1.4 7.4L16 20.8l-6.6 3.6 1.4-7.4-5.5-5.2 7.5-1L16 4z"
            fill={app.color}
          />
        </svg>
      );
    case "yalla":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M8 7l8 10 8-10M16 17v9"
            stroke={app.color}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="23" r="2.5" fill={app.color} />
        </svg>
      );
    case "smile":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="11.5" cy="12" r="2" fill={app.color} />
          <circle cx="20.5" cy="12" r="2" fill={app.color} />
          <path
            d="M8.5 17.5c1.8 3.6 4.4 5.2 7.5 5.2s5.7-1.6 7.5-5.2"
            stroke={app.color}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "fast-simon":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M18 4L8 18h7l-1 10 10-14h-7l1-10z"
            fill={app.color}
          />
        </svg>
      );
    case "shipx":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M7 8l18 16M25 8L7 24"
            stroke={app.color}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M19 8h6v6"
            stroke={app.color}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "aramex":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M5 20l11-11 4 4-7 7h14l-5 5H9l-4-5z"
            fill={app.color}
          />
        </svg>
      );
    case "shiprocket":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M25 7c-6.5.5-11.5 3.5-14 8l6 6c4.5-2.5 7.5-7.5 8-14z"
            fill={app.color}
          />
          <path
            d="M9 17l-3 5 5-3M14 22l-3 4 5-1"
            stroke={app.color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "swym":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M16 26.5s-9-5.7-9-12.3A5.3 5.3 0 0116 10a5.3 5.3 0 019 4.2c0 6.6-9 12.3-9 12.3z"
            fill={app.color}
          />
        </svg>
      );
    case "wishlist-king":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M5 22l2.5-10 5 4.5L16 9l3.5 7.5 5-4.5L27 22H5z"
            fill={app.color}
          />
          <rect x="6" y="24" width="20" height="2.6" rx="1.3" fill={app.color} />
        </svg>
      );
    case "ocean-widget":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M4 14c3-3 6-3 9 0s6 3 9 0 6-3 6-3M4 20c3-3 6-3 9 0s6 3 9 0 6-3 6-3"
            stroke={app.color}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "chatgpt":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="16" cy="16" r="5" stroke={app.color} strokeWidth="2.4" />
          <path
            d="M16 4v5M16 23v5M5.6 10l4.3 2.5M22.1 19.5l4.3 2.5M26.4 10l-4.3 2.5M9.9 19.5L5.6 22"
            stroke={app.color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "klaviyo":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M5 8h22l-5.5 8L27 24H5V8z" fill={app.color} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="16" cy="16" r="9" stroke={app.color} strokeWidth="2.8" />
        </svg>
      );
  }
}

export default function AppCard({
  app,
  active = false,
}: {
  app: AppIntegration;
  active?: boolean;
}) {
  return (
    <div
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.5rem] border p-4 text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:p-5"
      style={{
        background: `linear-gradient(160deg, ${app.color}36 0%, rgba(12,7,14,0.92) 72%)`,
        borderColor: active ? `${app.color}88` : `${app.color}44`,
        backdropFilter: "blur(18px) saturate(160%)",
        WebkitBackdropFilter: "blur(18px) saturate(160%)",
        boxShadow: active
          ? `0 0 56px -14px ${app.color}88, inset 0 1px 0 rgba(255,255,255,0.22)`
          : "0 14px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
      }}
    >
      {/* Glass specular top sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 40%)",
        }}
      />

      {/* Top: Heading (white + rose app name) & Category */}
      <div className="relative">
        <span
          className="inline-block rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider"
          style={{
            backgroundColor: `${app.color}1e`,
            borderColor: `${app.color}4d`,
            color: app.color,
          }}
        >
          {app.category}
        </span>

        <h3 className="mt-2 text-base font-bold leading-tight tracking-tight sm:text-lg xl:text-xl">
          <span className="text-white">{app.titleWhite}</span>{" "}
          <span className="text-accent-soft">{app.titleRose}</span>
        </h3>
      </div>

      {/* Middle: App's original icon in a decent centered size */}
      <div className="relative my-auto flex items-center justify-center py-2">
        <div
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl border backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:h-20 sm:w-20 xl:h-24 xl:w-24"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${app.color}36 0%, rgba(10,6,9,0.75) 85%)`,
            borderColor: `${app.color}66`,
            boxShadow: `0 0 32px -6px ${app.color}66, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
        >
          <AppBrandIcon
            app={app}
            className="h-8 w-8 sm:h-10 sm:w-10 xl:h-12 xl:w-12"
          />
        </div>
      </div>

      {/* Bottom: Short description */}
      <p className="relative text-[11px] leading-relaxed text-white/75 sm:text-xs xl:text-sm">
        {app.description}
      </p>
    </div>
  );
}
