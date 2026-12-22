const problems = [
  { title: "Your website loses visitors", desc: "It is slow, dated or hard to use on a phone, so people leave before they understand what you offer." },
  { title: "Customers cannot find you", desc: "You do not show up on Google or Maps when someone nearby searches for what you sell." },
  { title: "Your brand looks different everywhere", desc: "Website, Google profile and social pages say different things, which makes people hesitate." },
  { title: "Ad spend with no clear return", desc: "Ads and posts go out, but you cannot tell which ones bring enquiries." },
];

export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-balance text-foreground md:text-[56px] lg:sticky lg:top-32">
            Your customers are searching. <span className="mark">Can they find you?</span>
          </h2>
        </div>
        <ul className="border-t border-foreground/80 lg:col-span-6 lg:col-start-7">
          {problems.map((p) => (
            <li key={p.title} className="border-b border-border py-8">
              <h3 className="text-2xl font-medium tracking-tight text-foreground">{p.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{p.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
