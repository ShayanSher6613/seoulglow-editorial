import { Menu } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-6 py-5 md:px-12 md:py-6">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-peach" />
          <a href="/" className="font-serif text-lg tracking-[0.28em] text-foreground">
            SEOULGLOW
          </a>
        </div>
        <nav className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.22em] text-muted-foreground md:flex">
          <a href="#routine" className="transition-colors hover:text-foreground">Glass Skin Routines</a>
          <a href="#ingredients" className="transition-colors hover:text-foreground">Ingredient Deep Dives</a>
          <a href="#dupes" className="transition-colors hover:text-foreground">Viral Dupes</a>
          <a href="#journal" className="transition-colors hover:text-foreground">Journal</a>
        </nav>
        <div className="flex items-center gap-6">
          <a
            href="#newsletter"
            className="hidden text-[11px] uppercase tracking-[0.22em] text-foreground md:inline-block"
          >
            Subscribe
            <span className="ml-2 inline-block translate-y-px">→</span>
          </a>
          <button aria-label="Menu" className="md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}