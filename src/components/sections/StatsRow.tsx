const STATS = [
  { value: "2+", label: "Years on Shopify" },
  { value: "8+", label: "Shopify Stores Shipped" },
  { value: "5", label: "Countries Served" },
  { value: "10x", label: "Faster with AI Workflows" },
  { value: "100%", label: "On-Time Delivery" },
];

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 gap-6 border-t border-border pt-10 md:grid-cols-5 md:gap-8">
      {STATS.map((stat) => (
        <div key={stat.label} className="hero-stat">
          <p className="text-3xl md:text-4xl font-bold text-foreground">
            {stat.value}
          </p>
          <p className="mt-1 text-sm text-foreground/60">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
