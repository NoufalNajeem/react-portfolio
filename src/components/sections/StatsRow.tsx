const STATS = [
  { value: "2+", label: "Years on Shopify" },
  { value: "8+", label: "Shopify Stores Shipped" },
  { value: "5", label: "Countries Served" },
  { value: "10x", label: "Faster with AI Workflows", desktopOnly: true },
  { value: "100%", label: "On-Time Delivery" },
];

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 gap-4 border-t border-border pt-6 md:grid-cols-5 md:gap-8 md:pt-10">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className={`hero-stat ${stat.desktopOnly ? "hidden md:block" : ""}`.trim()}
        >
          <p className="text-2xl font-bold text-foreground md:text-4xl">
            {stat.value}
          </p>
          <p className="mt-0.5 text-xs text-foreground/60 md:mt-1 md:text-sm">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
