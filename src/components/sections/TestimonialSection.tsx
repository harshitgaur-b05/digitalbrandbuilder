import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    name: "Rohit Sharma",
    company: "Elite Fitness Delhi",
    role: "Managing Director",
    text: "Since partnering with Digital Brand Builder, our local search traffic has skyrocketed. We've seen a 40% increase in walk-ins and memberships within just three months.",
  },
  {
    name: "Priya Patel",
    company: "Patel & Co. Consultants",
    role: "Founder & Principal",
    text: "They redesigned our outdated website and created a brand identity that actually reflects our expertise. The professional look has helped us close higher-ticket clients.",
  },
  {
    name: "Amit Desai",
    company: "Desai Auto Care",
    role: "Operations Head",
    text: "I was skeptical about SEO, but the results speak for themselves. We are now ranking #1 for 'car repair near me' and our phones haven't stopped ringing.",
  },
];

function Author({ name, role, company }: { name: string; role: string; company: string }) {
  return (
    <figcaption className="mt-6 flex items-center gap-3 text-sm">
      <span aria-hidden="true" className="h-px w-8 bg-cta" />
      <span>
        <span className="block font-semibold text-foreground">{name}</span>
        <span className="text-muted-foreground">{role}, {company}</span>
      </span>
    </figcaption>
  );
}

export default function TestimonialSection() {
  const [lead, ...rest] = testimonials;
  return (
    <section className="bg-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading title="What clients say" />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <figure className="lg:col-span-7">
            <span aria-hidden="true" className="block h-12 text-8xl leading-none text-cta">&ldquo;</span>
            <blockquote className="mt-2 text-3xl font-medium leading-[1.3] tracking-[-0.02em] text-balance text-foreground md:text-[40px]">
              {lead.text}
            </blockquote>
            <Author {...lead} />
          </figure>
          <div className="lg:col-span-4 lg:col-start-9">
            {rest.map((t) => (
              <figure key={t.name} className="border-t border-foreground/15 py-8 first:pt-6">
                <blockquote className="leading-relaxed text-foreground">{t.text}</blockquote>
                <Author {...t} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
