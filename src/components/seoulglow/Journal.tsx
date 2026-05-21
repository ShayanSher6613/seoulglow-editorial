const posts = [
  {
    n: "01",
    cat: "Viral Dupes",
    title: "The $14 essence that quietly outperforms a $98 cult favorite.",
    read: "5 min",
  },
  {
    n: "02",
    cat: "Routines",
    title: "Why the seven-skin method still works — and how to do it in three.",
    read: "6 min",
  },
  {
    n: "03",
    cat: "Ingredient Index",
    title: "Snail mucin, decoded: what it actually does at a molecular level.",
    read: "9 min",
  },
];

export function Journal() {
  return (
    <section id="journal" className="border-t border-border/60 py-28 md:py-36">
      <div className="mx-auto max-w-[1480px] px-6 md:px-12">
        <div className="mb-16 flex items-end justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Chapter 03 — The Journal
            </p>
            <h2 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
              From the editor's desk.
            </h2>
          </div>
          <a
            href="#"
            className="hidden text-[11px] uppercase tracking-[0.22em] text-foreground underline underline-offset-8 md:inline-block"
          >
            All entries →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {posts.map((p) => (
            <a
              key={p.n}
              href="#"
              className="group flex min-h-[320px] flex-col justify-between bg-background p-8 transition-colors hover:bg-secondary/50 md:p-10"
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span>N° {p.n}</span>
                <span>{p.cat}</span>
              </div>
              <h3 className="mt-12 font-serif text-2xl leading-tight md:text-[1.75rem]">
                {p.title}
              </h3>
              <div className="mt-12 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span>Read · {p.read}</span>
                <span className="text-foreground transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}