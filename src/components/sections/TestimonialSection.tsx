import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    name: "Rohit Sharma",
    result: "+40%",
    resultLabel: 'walk-ins and memberships',
    company: "Elite Fitness Delhi",
    role: "Managing Director",
    text: "Since partnering with Digital Brand Builder, our local search traffic has skyrocketed. We've seen a 40% increase in walk-ins and memberships within just three months.",
  },
  {
    name: "Priya Patel",
    result: "Higher-ticket",
    resultLabel: 'clients closed',
    company: "Patel & Co. Consultants",
    role: "Founder & Principal",
    text: "They redesigned our outdated website and created a brand identity that actually reflects our expertise. The professional look has helped us close higher-ticket clients.",
  },
  {
    name: "Amit Desai",
    result: "#1",
    resultLabel: 'for "car repair near me"',
    company: "Desai Auto Care",
    role: "Operations Head",
    text: "I was skeptical about SEO, but the results speak for themselves. We are now ranking #1 for 'car repair near me' and our phones haven't stopped ringing.",
  },
];

export default function TestimonialSection() {
  return (
    <section className="bg-muted py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading title="What clients say" />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-foreground/10 bg-card p-7 md:p-8">
              {/* The outcome each client names, pulled out so the section can be scanned */}
              <p className="border-b border-foreground/10 pb-6">
                <span className="block text-4xl font-medium leading-tight tracking-[-0.03em] text-foreground">{t.result}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{t.resultLabel}</span>
              </p>
              <blockquote className="mt-6 mb-8 leading-relaxed text-pretty text-foreground/90">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 text-sm">
                <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cta font-semibold text-cta-foreground">
                  {t.name.split(" ").map((part) => part[0]).join("")}
                </span>
                <span>
                  <span className="block font-semibold text-foreground">{t.name}</span>
                  <span className="block text-muted-foreground">{t.role}, {t.company}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
