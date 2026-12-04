import type { Service } from "@/data/services";

export default function ServiceCard({
  service,
  active,
}: {
  service: Service;
  active: boolean;
}) {
  const Icon = service.icon;

  return (
    <div
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border p-5 transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.03]"
      style={{
        background: `linear-gradient(160deg, ${service.glow}33 0%, rgba(10,6,9,0.55) 65%)`,
        borderColor: `${service.glow}3d`,
        backdropFilter: "blur(18px) saturate(160%)",
        WebkitBackdropFilter: "blur(18px) saturate(160%)",
        boxShadow: active
          ? `0 0 60px -12px ${service.glow}99, inset 0 1px 0 rgba(255,255,255,0.2)`
          : "inset 0 1px 0 rgba(255,255,255,0.1)",
      }}
    >
      {/* faint top sheen for extra glass feel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 35%)",
        }}
      />

      <div
        className="relative flex h-11 w-11 items-center justify-center rounded-xl text-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
        style={{ backgroundColor: `${service.glow}30`, color: service.glow }}
      >
        <Icon />
      </div>

      <h3 className="relative mt-4 text-lg font-bold leading-snug text-white">
        {service.title}
      </h3>
      <p className="relative mt-2 text-xs leading-relaxed text-white/75">
        {service.description}
      </p>

      {service.code && (
        <p className="relative mt-3 truncate rounded-md bg-black/30 px-2 py-1 font-mono text-[0.65rem] text-white/60 backdrop-blur-sm">
          {service.code}
        </p>
      )}

      <div className="relative mt-auto flex flex-wrap gap-1.5 pt-4">
        {service.tags.map((tag, i) => (
          <span
            key={tag}
            className="rounded-full px-2.5 py-1 text-[0.65rem] font-medium"
            style={
              i === 0
                ? { backgroundColor: service.glow, color: "#0a0609" }
                : { backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)" }
            }
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
