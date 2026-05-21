import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-model.jpg";
import productToner from "@/assets/product-toner.jpg";
import productEssence from "@/assets/product-essence.jpg";
import productSerum from "@/assets/product-serum.jpg";
import productSpf from "@/assets/product-spf.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SEOULGLOW — The 4-Step Routine for Actual Glass Skin" },
      {
        name: "description",
        content:
          "Editorial K-Beauty guides, ingredient deep dives, and the viral 4-step routine for glass skin. Honest dupes, honest reviews.",
      },
    ],
  }),
});

const products = [
  {
    step: "01",
    category: "Hydrating Toner",
    name: "Anua Heartleaf 77% Soothing Toner",
    formulation:
      "A weightless, water-thin essence-toner. 77% Centella Asiatica extract calms post-acne redness while panthenol rebuilds the moisture barrier. Sinks in without a film—patted, never wiped.",
    image: productToner,
    yesstyle: "Buy on YesStyle — 10% Off",
    amazon: "Check Amazon Prime",
  },
  {
    step: "02",
    category: "Hydrating Essence",
    name: "COSRX Advanced Snail 96 Mucin Power Essence",
    formulation:
      "A slightly viscous, slip-textured essence built on 96% snail secretion filtrate. Plumps overnight, fades pigmentation, and gives the signature dewy bounce. Pat in two thin layers.",
    image: productEssence,
    yesstyle: "Buy on YesStyle — 10% Off",
    amazon: "Check Amazon Prime",
  },
  {
    step: "03",
    category: "Targeted Serum",
    name: "Beauty of Joseon Glow Serum Propolis + Niacinamide",
    formulation:
      "A honey-amber serum that walks the line between treatment and glow. 60% propolis extract and 2% niacinamide refine tone, brighten dullness, and leave skin lit from within.",
    image: productSerum,
    yesstyle: "Buy on YesStyle — 10% Off",
    amazon: "Check Amazon Prime",
  },
  {
    step: "04",
    category: "Daily SPF",
    name: "Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+",
    formulation:
      "The non-negotiable finale. A milky chemical SPF50+ PA++++ with rice extract and probiotics—no white cast, no greasy film, layers under makeup like a dream.",
    image: productSpf,
    yesstyle: "Buy on YesStyle — 10% Off",
    amazon: "Check Amazon Prime",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Routine />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="border-b border-border/60">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <a href="/" className="font-serif text-xl tracking-[0.25em] text-foreground">
          SEOULGLOW
        </a>
        <nav className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.22em] text-muted-foreground md:flex">
          <a href="#routine" className="transition-colors hover:text-foreground">
            Glass Skin Routines
          </a>
          <a href="#ingredients" className="transition-colors hover:text-foreground">
            Ingredient Deep Dives
          </a>
          <a href="#dupes" className="transition-colors hover:text-foreground">
            Viral Dupes
          </a>
        </nav>
        <a
          href="#routine"
          className="hidden text-[11px] uppercase tracking-[0.22em] text-foreground underline underline-offset-8 md:inline-block"
        >
          The Edit
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-20 pt-16 md:px-12 md:pb-32 md:pt-24">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="flex flex-col justify-between md:col-span-7 md:pr-8">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-10 bg-foreground/40" />
            Issue 04 — Spring Edit
          </div>

          <div className="mt-12 md:mt-0">
            <span className="inline-block rounded-full bg-peach px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-accent-foreground">
              Viral Pinterest Routine
            </span>
            <h1 className="mt-8 font-serif text-5xl leading-[1.02] tracking-tight text-foreground md:text-7xl lg:text-[5.5rem]">
              The 4-Step
              <br />
              Routine for
              <br />
              <em className="font-normal italic">Actual</em> Glass Skin.
            </h1>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              Forget the 12-step lore. After six months of testing Seoul's most-saved
              shelfies, we narrowed the cult routine down to four products that actually
              earn their place on a bathroom counter.
            </p>
          </div>

          <div className="mt-12 flex items-end justify-between gap-8 border-t border-border/60 pt-6 md:mt-0">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Edited by
              </p>
              <p className="mt-1 font-serif text-base italic">Mina Park</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Read time
              </p>
              <p className="mt-1 font-serif text-base italic">7 minutes</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-peach-soft">
            <img
              src={heroImg}
              alt="Soft pink peony in a glass dish of water — editorial K-beauty still life"
              width={1100}
              height={1600}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-foreground/70">
              <span>Plate 01</span>
              <span>SEOULGLOW · 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Routine() {
  return (
    <section id="routine" className="border-t border-border/60 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            The Edit — Four Products
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
            Every shelf staple, ranked and reviewed.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
            Tap through to the retailer with the best live price. Disclosures sit at the
            foot of the page — nothing on this list is sponsored.
          </p>
        </div>

        <div className="mx-auto mt-20 max-w-3xl space-y-12">
          {products.map((p) => (
            <ProductCard key={p.step} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  step,
  category,
  name,
  formulation,
  image,
  yesstyle,
  amazon,
}: (typeof products)[number]) {
  return (
    <article className="grid grid-cols-1 gap-0 overflow-hidden border border-border/70 bg-card md:grid-cols-12">
      <div className="relative bg-peach-soft md:col-span-5">
        <img
          src={image}
          alt={name}
          loading="lazy"
          width={900}
          height={900}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-5 top-5 font-serif text-xs italic tracking-wider text-foreground/70">
          Step {step}
        </span>
      </div>
      <div className="flex flex-col justify-between p-8 md:col-span-7 md:p-10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            {category}
          </p>
          <h3 className="mt-4 font-serif text-2xl leading-snug md:text-[1.75rem]">
            {name}
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {formulation}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#"
            rel="sponsored nofollow noopener"
            className="inline-flex flex-1 items-center justify-center bg-primary px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            {yesstyle}
          </a>
          <a
            href="#"
            rel="sponsored nofollow noopener"
            className="inline-flex flex-1 items-center justify-center border border-foreground px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
          >
            {amazon}
          </a>
        </div>
      </div>
    </article>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl tracking-[0.22em]">SEOULGLOW</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/70">
              An independent editorial guide to Korean skincare. Quietly obsessed with
              ingredient decks, texture, and the long arc of a good barrier.
            </p>
          </div>
          <div className="md:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.3em] text-background/60">
              Affiliate Disclosure
            </p>
            <p className="mt-4 text-xs leading-relaxed text-background/75 md:text-sm">
              SEOULGLOW is reader-supported. Some outbound product links on this site are
              affiliate links — when you purchase through them we may earn a small
              commission from YesStyle, Amazon, Stylevana, or Olive Young Global at no
              additional cost to you. Commissions never influence which products are
              selected, ranked, or recommended; our editorial decisions are made
              independently of any brand or retailer relationship. As an Amazon Associate
              we earn from qualifying purchases. All trademarks belong to their
              respective owners.
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-background/15 pt-8 text-[10px] uppercase tracking-[0.28em] text-background/55 md:flex-row md:items-center">
          <p>© 2026 SEOULGLOW Editorial</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-background">Privacy</a>
            <a href="#" className="hover:text-background">Terms</a>
            <a href="#" className="hover:text-background">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
