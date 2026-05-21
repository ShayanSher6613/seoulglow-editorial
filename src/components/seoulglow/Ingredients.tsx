import leafImg from "@/assets/ingredient-leaf.jpg";
import dropImg from "@/assets/editorial-2.jpg";

const ingredients = [
  {
    code: "I—01",
    name: "Centella Asiatica",
    role: "Calms · Repairs",
    body: "Long studied in Korean dermatology, this small wetland herb is the quiet hero behind every soothing toner on the list.",
  },
  {
    code: "I—02",
    name: "Snail Secretion Filtrate",
    role: "Plumps · Heals",
    body: "Rich in glycoproteins and hyaluronic acid. The texture is unusual; the bounce, after one week, is undeniable.",
  },
  {
    code: "I—03",
    name: "Niacinamide 2–5%",
    role: "Brightens · Refines",
    body: "The barrier-friendly active. Tones, tightens pores, and quietly evens out years of sun exposure.",
  },
  {
    code: "I—04",
    name: "Propolis Extract",
    role: "Glows · Soothes",
    body: "Bee-derived resin with antimicrobial calm. Brings that wet, lit-from-within finish without any added shimmer.",
  },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="bg-secondary/40 py-28 md:py-40">
      <div className="mx-auto max-w-[1480px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12">
          {/* Left rail */}
          <div className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Chapter 02 — Field Notes
            </p>
            <h2 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
              Ingredients,
              <br />
              <em className="font-normal italic text-muted-foreground">studied like</em>
              <br />
              specimens.
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              We read every formulation deck so you don't have to. Below: the four actives
              doing the actual work in this season's edit.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-6">
              <figure className="relative aspect-square overflow-hidden bg-peach-soft">
                <img
                  src={leafImg}
                  alt="Heartleaf centella specimens on cream paper"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </figure>
              <figure className="relative aspect-square overflow-hidden bg-peach-soft">
                <img
                  src={dropImg}
                  alt="Serum droplet on marble surface"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </figure>
            </div>
          </div>

          {/* Right list */}
          <div className="md:col-span-7">
            <ul className="divide-y divide-border/60 border-y border-border/60">
              {ingredients.map((it) => (
                <li
                  key={it.code}
                  className="group grid grid-cols-12 gap-4 py-8 transition-colors hover:bg-background/50 md:gap-8 md:py-10"
                >
                  <div className="col-span-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:col-span-1 md:pt-2">
                    {it.code}
                  </div>
                  <div className="col-span-10 md:col-span-7">
                    <h3 className="font-serif text-2xl leading-tight md:text-[2rem]">
                      {it.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {it.body}
                    </p>
                  </div>
                  <div className="col-span-12 flex items-start justify-between md:col-span-4 md:justify-end">
                    <p className="font-serif text-base italic text-muted-foreground md:text-right md:text-lg">
                      {it.role}
                    </p>
                    <span className="ml-4 inline-block translate-y-1 text-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-foreground md:ml-6">
                      →
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}