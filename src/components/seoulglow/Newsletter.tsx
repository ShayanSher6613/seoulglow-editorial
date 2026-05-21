export function Newsletter() {
  return (
    <section id="newsletter" className="bg-foreground py-28 text-background md:py-36">
      <div className="mx-auto max-w-[1100px] px-6 text-center md:px-12">
        <p className="text-[10px] uppercase tracking-[0.3em] text-background/60">
          The Dispatch — Saturdays at 9am KST
        </p>
        <h2 className="mt-8 font-serif text-5xl leading-[1.02] tracking-tight text-background md:text-7xl">
          One letter,
          <br />
          <em className="font-normal italic text-background/70">one routine,</em>{" "}
          every week.
        </h2>
        <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-background/70">
          New launches, honest verdicts, and the products that quietly entered the Seoul
          inner circle. No fluff, no sponsorships.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-12 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 border border-background/25 bg-transparent px-5 py-4 text-sm text-background placeholder:text-background/40 focus:border-background focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-3 bg-background px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-90"
          >
            Subscribe →
          </button>
        </form>
        <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-background/40">
          Free · 42,000 readers · Unsubscribe anytime
        </p>
      </div>
    </section>
  );
}