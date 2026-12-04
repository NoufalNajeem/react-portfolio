import type { AppIntegration } from "@/data/apps";

function isLight(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

export default function AppCard({ app }: { app: AppIntegration }) {
  const Icon = app.icon;
  const textColor = isLight(app.color) ? "#0a0609" : "#ffffff";

  return (
    <div
      className="group flex h-full w-full flex-col justify-between rounded-2xl p-4 shadow-xl transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.04]"
      style={{ backgroundColor: app.color, color: textColor }}
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full text-xl font-bold transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        style={{ backgroundColor: `${textColor}1a` }}
      >
        {Icon ? <Icon /> : app.monogram}
      </div>
      <div>
        <p className="text-sm font-bold leading-tight">{app.name}</p>
        <p className="mt-0.5 text-[0.65rem] opacity-70">{app.category}</p>
      </div>
    </div>
  );
}
