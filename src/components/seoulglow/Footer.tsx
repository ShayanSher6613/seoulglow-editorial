export function Footer() {
  return (
    <footer className="bg-secondary/60 text-foreground">
      <div className="mx-auto max-w-[1480px] px-6 py-20 md:px-12 md:py-24">
        {/* Top brand block */}
        <div className="grid grid-cols-1 gap-12 border-b border-border/60 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-peach" />
              <p className="font-serif text-xl tracking-[0.28em]">SEOULGLOW</p>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              An independent editorial guide to Korean skincare. Quietly obsessed with
              ingredient decks, texture, and the long arc of a good barrier.
            </p>
          </div>

          <FooterCol
            title="Read"
            links={["Glass Skin Routines", "Ingredient Deep Dives", "Viral Dupes", "The Journal"]}
          />
          <FooterCol
            title="About"
            links={["Our Method", "Editorial Standards", "Contributors", "Press"]}
          />
          <FooterCol
            title="Follow"
            links={["Newsletter", "Pinterest", "Instagram", "Substack"]}
          />
        </div>

        {/* Affiliate disclosure */}
        <div className="grid grid-cols-1 gap-10 border-b border-border/60 py-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Affiliate Disclosure
            </p>
            <p className="mt-3 font-serif text-base italic">Transparency, in full.</p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground md:col-span-9 md:text-sm">
            SEOULGLOW is reader-supported. Some outbound product links on this site are
            affiliate links — when you purchase through them we may earn a small commission
            from YesStyle, Amazon, Stylevana, or Olive Young Global at no additional cost to
            you. Commissions never influence which products are selected, ranked, or
            recommended; our editorial decisions are made independently of any brand or
            retailer relationship. As an Amazon Associate we earn from qualifying purchases.
            All trademarks belong to their respective owners.
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-10 text-[10px] uppercase tracking-[0.28em] text-muted-foreground md:flex-row md:items-center">
          <p>© 2026 SEOULGLOW Editorial · Seoul, KR</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookie Policy</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="md:col-span-2">
      <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{title}</p>
      <ul className="mt-6 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-foreground/80 transition-colors hover:text-foreground">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}