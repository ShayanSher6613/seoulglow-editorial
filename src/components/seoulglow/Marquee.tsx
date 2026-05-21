const items = [
  "As featured in Vogue Korea",
  "★ 4.9 reader rating",
  "Refinery29",
  "Cult Beauty Awards 2025",
  "Allure K-Beauty Edit",
  "Into The Gloss",
  "Byrdie",
  "1.2M Pinterest saves",
];

export function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="border-y border-border/60 bg-secondary/40 py-5 overflow-hidden">
      <div className="flex w-max animate-marquee gap-16 whitespace-nowrap text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-16">
            {t}
            <span className="text-foreground/30">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}