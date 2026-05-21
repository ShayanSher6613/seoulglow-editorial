import { motion } from "motion/react";
import heroImg from "@/assets/hero-model.jpg";
import editorial1 from "@/assets/editorial-1.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1480px] px-6 pb-24 pt-12 md:px-12 md:pb-36 md:pt-20">
        {/* meta row */}
        <div className="mb-16 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-foreground/40" />
            Issue N°04 — Spring Edit
          </div>
          <div className="hidden md:block">Seoul · Paris · Brooklyn</div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-12">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-peach px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-accent-foreground">
              <span className="h-1 w-1 rounded-full bg-foreground" />
              Viral Pinterest Routine
            </span>
            <h1 className="mt-8 font-serif text-[3.25rem] leading-[0.98] tracking-[-0.02em] text-foreground md:text-[6.5rem] lg:text-[7.5rem]">
              The 4-Step
              <br />
              Routine for
              <br />
              <em className="font-normal italic text-foreground/85">Actual</em>{" "}
              <span className="relative inline-block">
                Glass
                <span className="absolute -right-2 -top-2 hidden h-3 w-3 rounded-full bg-peach md:block" />
              </span>{" "}
              Skin.
            </h1>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <img
                src={heroImg}
                alt="Editorial peony in a glass dish — soft, dewy K-beauty still life"
                width={1100}
                height={1600}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[9px] uppercase tracking-[0.25em] text-foreground backdrop-blur">
                Plate 01
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lower row */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-border/60 pt-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={editorial1}
                alt="Jade roller and gua sha resting on cream silk"
                loading="lazy"
                width={1080}
                height={1920}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-5 md:pt-4">
            <p className="font-serif text-2xl leading-snug text-foreground text-balance md:text-[1.75rem]">
              <em className="italic text-muted-foreground">Forget the 12-step lore.</em>{" "}
              After six months of testing Seoul's most-saved shelfies, we narrowed the cult
              routine down to four products that actually earn their place on a bathroom
              counter.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#routine"
                className="group inline-flex items-center gap-3 bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                Read the routine
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#ingredients"
                className="inline-flex items-center gap-3 border border-foreground px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
              >
                Ingredient index
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:pt-4">
            <dl className="space-y-6 text-sm">
              <Stat k="Products tested" v="148" />
              <Stat k="Final shortlist" v="4" />
              <Stat k="Months in trial" v="6" />
              <Stat k="Reader ratings" v="4.9 / 5" />
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-border/50 pb-3">
      <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{k}</dt>
      <dd className="font-serif text-xl italic text-foreground">{v}</dd>
    </div>
  );
}