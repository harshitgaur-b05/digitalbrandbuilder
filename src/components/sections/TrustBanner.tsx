const brands = [
  "ICICI Bank", "Tata Motors", "Kia", "Nykaa", "ITC Limited",
  "Sanskriti Sarees", "Jagdeswari", "Jai Shree Jagdambe",
];

export default function TrustBanner() {
  return (
    <section id="trust" className="border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:px-8 lg:flex-row lg:items-center lg:gap-12">
        <p className="shrink-0 text-sm leading-snug text-muted-foreground lg:border-r lg:border-border lg:pr-12">
          <span className="block text-3xl font-medium tracking-tight text-foreground">80+</span>
          brands trust us
        </p>
        <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {brands.map((brand) => (
            <li key={brand} className="text-sm font-semibold uppercase tracking-[0.12em] text-foreground/60">
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
