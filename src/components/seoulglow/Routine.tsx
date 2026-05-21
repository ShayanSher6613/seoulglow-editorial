import { motion } from "motion/react";
import { Star } from "lucide-react";
import productToner from "@/assets/product-toner.jpg";
import productEssence from "@/assets/product-essence.jpg";
import productSerum from "@/assets/product-serum.jpg";
import productSpf from "@/assets/product-spf.jpg";

const products = [
  {
    step: "01",
    category: "Hydrating Toner",
    name: "Anua Heartleaf 77% Soothing Toner",
    price: "$22",
    rating: 4.9,
    reviews: "12,840",
    badge: "Editor's Pick",
    formulation:
      "A weightless, water-thin essence-toner. 77% Centella Asiatica extract calms post-acne redness while panthenol rebuilds the moisture barrier. Sinks in without a film — patted, never wiped.",
    notes: ["Centella 77%", "Panthenol", "PHA"],
    image: productToner,
  },
  {
    step: "02",
    category: "Hydrating Essence",
    name: "COSRX Advanced Snail 96 Mucin Power Essence",
    price: "$25",
    rating: 4.8,
    reviews: "38,210",
    badge: "Cult Status",
    formulation:
      "Slip-textured essence built on 96% snail secretion filtrate. Plumps overnight, fades pigmentation, and gives the signature dewy bounce. Pat in two thin layers — never rub.",
    notes: ["Snail Mucin 96%", "Sodium Hyaluronate", "Allantoin"],
    image: productEssence,
  },
  {
    step: "03",
    category: "Targeted Serum",
    name: "Beauty of Joseon Glow Serum",
    price: "$17",
    rating: 4.9,
    reviews: "21,506",
    badge: "Best Value",
    formulation:
      "Honey-amber serum that walks the line between treatment and glow. 60% propolis extract with 2% niacinamide refines tone, brightens dullness, and leaves skin lit from within.",
    notes: ["Propolis 60%", "Niacinamide 2%", "Honey Extract"],
    image: productSerum,
  },
  {
    step: "04",
    category: "Daily SPF",
    name: "Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+",
    price: "$18",
    rating: 4.9,
    reviews: "47,920",
    badge: "Non-Negotiable",
    formulation:
      "The non-negotiable finale. A milky chemical SPF50+ PA++++ with rice extract and probiotics — no white cast, no greasy film, layers under makeup like a dream.",
    notes: ["SPF50+ PA++++", "Rice Extract", "Lactobacillus"],
    image: productSpf,
  },
];

export function Routine() {
  return (
    <section id="routine" className="border-t border-border/60 py-28 md:py-40">
      <div className="mx-auto max-w-[1480px] px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              The Edit — Chapter 01
            </p>
            <h2 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight md:text-7xl">
              Four shelf staples,
              <br />
              <em className="font-normal italic text-muted-foreground">ranked & reviewed.</em>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-3">
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:ml-auto">
              Each retailer link is live-checked against the lowest current price. Disclosures
              live at the foot of the page — nothing on this list is sponsored.
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="mt-20 space-y-6">
          {products.map((p, i) => (
            <ProductCard key={p.step} index={i} {...p} />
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
  price,
  rating,
  reviews,
  badge,
  formulation,
  notes,
  image,
  index,
}: (typeof products)[number] & { index: number }) {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid grid-cols-1 overflow-hidden border border-border/70 bg-card transition-colors hover:bg-secondary/40 md:grid-cols-12"
    >
      {/* Image */}
      <div
        className={`relative aspect-[5/4] bg-peach-soft md:aspect-auto md:col-span-5 ${
          reverse ? "md:order-2" : ""
        }`}
      >
        <img
          src={image}
          alt={name}
          loading="lazy"
          width={900}
          height={900}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-5 top-5 rounded-full bg-background/85 px-3 py-1 text-[9px] uppercase tracking-[0.25em] text-foreground backdrop-blur">
          {badge}
        </div>
        <div className="absolute right-5 top-5 font-serif text-[3.5rem] italic leading-none text-foreground/35">
          {step}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col justify-between gap-8 p-8 md:col-span-7 md:p-12">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Step {step} · {category}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Star className="h-3 w-3 fill-foreground stroke-none" />
              <span className="font-medium text-foreground">{rating}</span>
              <span>· {reviews} reviews</span>
            </div>
          </div>

          <h3 className="mt-5 font-serif text-3xl leading-[1.1] md:text-[2.5rem]">{name}</h3>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {formulation}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {notes.map((n) => (
              <span
                key={n}
                className="rounded-full border border-border bg-background px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/60 pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              From
            </p>
            <p className="font-serif text-2xl italic">{price}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              rel="sponsored nofollow noopener"
              className="group/btn inline-flex items-center justify-center gap-3 bg-primary px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Buy on YesStyle · 10% Off
              <span className="transition-transform group-hover/btn:translate-x-1">→</span>
            </a>
            <a
              href="#"
              rel="sponsored nofollow noopener"
              className="inline-flex items-center justify-center gap-3 border border-foreground px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
            >
              Check Amazon Prime
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}