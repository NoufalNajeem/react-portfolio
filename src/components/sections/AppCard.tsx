import type { AppIntegration } from "@/data/apps";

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
        background: `linear-gradient(160deg, ${app.color}3a 0%, rgba(12,7,14,0.95) 72%), #0e0811`,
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

      {/* Top: Category pill & Brand-colored App Name */}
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

        <h3
          className="mt-2 truncate text-base font-bold leading-tight tracking-tight sm:text-lg xl:text-xl"
          style={{ color: app.color }}
        >
          {app.name}
        </h3>
      </div>

      {/* Middle: Real Shopify App Store icon in a decent centered size */}
      <div className="relative my-auto flex items-center justify-center py-2">
        <div
          className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:h-20 sm:w-20 xl:h-24 xl:w-24"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${app.color}36 0%, rgba(10,6,9,0.75) 85%)`,
            borderColor: `${app.color}66`,
            boxShadow: `0 0 32px -6px ${app.color}66, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
        >
          {app.iconImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={app.iconImage}
              alt={app.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 32 32"
              className="h-9 w-9 sm:h-11 sm:w-11 xl:h-12 xl:w-12"
              fill="none"
              aria-hidden
            >
              <path
                d="M8 7l8 10 8-10M16 17v9"
                stroke={app.color}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="23" r="2.5" fill={app.color} />
            </svg>
          )}
        </div>
      </div>

      {/* Bottom: Short description */}
      <p className="relative text-[11px] leading-relaxed text-white/75 sm:text-xs xl:text-sm">
        {app.description}
      </p>
    </div>
  );
}
