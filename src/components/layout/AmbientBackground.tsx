// a single, page-wide version of the glow that used to live only inside
// the Hero section. Fixed to the viewport (not the page), so it stays put
// behind every section as the page scrolls, instead of each section
// having its own flat, unlit background.
export default function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-32 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/30 blur-[120px]" />
      <div className="absolute bottom-[-10rem] left-[-6rem] h-[24rem] w-[24rem] rounded-full bg-accent-dim/45 blur-[110px]" />
      <div className="absolute top-[45%] left-[55%] h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-dim/30 blur-[130px]" />
      <div className="absolute bottom-[8%] right-[6%] h-[22rem] w-[22rem] rounded-full bg-accent/20 blur-[120px]" />
      <div className="absolute top-[10%] left-[8%] h-[20rem] w-[20rem] rounded-full bg-accent-soft/15 blur-[130px]" />
    </div>
  );
}
