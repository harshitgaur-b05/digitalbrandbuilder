import SectionHeading from "./SectionHeading";

const steps = [
  { title: "Audit", desc: "We review your market, competitors, search gaps and website problems." },
  { title: "Build", desc: "We fix or rebuild the website and set up tracking so every enquiry is counted." },
  { title: "Get found", desc: "We work on SEO, your Google Business Profile and local map rankings." },
  { title: "Advertise", desc: "We run Google and Meta campaigns aimed at people ready to buy." },
  { title: "Improve", desc: "We check the numbers every week and move budget to what works." },
];

export default function ProcessSection() {
  return (
    <section id="how-it-works" className="dark scroll-mt-20 bg-[#123c2a] py-24 text-foreground md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading title="How we work" intro="Five steps, in this order. Each one builds on the last." />
        <ol className="grid md:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-l border-white/20 pb-10 pl-6 last:pb-0 md:border-t md:border-l-0 md:pt-8 md:pr-6 md:pb-0 md:pl-0">
              <span aria-hidden="true" className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-cta md:-top-[5px] md:left-0" />
              <span className="text-4xl font-light tabular-nums text-cta">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-medium text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
