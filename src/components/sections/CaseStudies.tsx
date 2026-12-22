import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const cases = [
  {
    industry: "D2C Fashion Brand",
    metric: "+240% GMV Growth",
    challenge: "An offline fashion retailer had zero local search presence and no reliable ecommerce funnel to capture online demand beyond foot traffic.",
    solution: "Engineered a headless, sub-second Next.js storefront, executed localized category SEO for high-intent keywords, and rolled out high-converting Meta retargeting funnels.",
    result: "Achieved sustained revenue growth within 90 days, scaled Google Map pack rankings to #1 across target pin codes, and unlocked a national D2C sales channel.",
  },
  {
    industry: "B2B Precision Manufacturing",
    metric: "4.8× Average ROAS",
    challenge: "A high-precision industrial manufacturer was relying purely on word-of-mouth with an outdated static site, losing commercial contracts to digital-first competitors.",
    solution: "Deployed a modern technical showcase website with interactive capability matrices, backed by high-intent B2B search engine optimization and targeted Google Ads.",
    result: "Achieved 4.8× average ROAS on acquisition campaigns, ranked top 3 nationwide for commercial queries, and closed major enterprise export agreements.",
  },
];

export default function CaseStudies() {
  return (
    <section id="results" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading title={<>Results from <span className="mark">our work</span></>} />
        <div className="grid gap-5 lg:grid-cols-2">
          {cases.map((cs, i) => {
            const featured = i === 0;
            const [value, ...label] = cs.metric.split(" ");
            return (
              <article
                key={cs.industry}
                className={`rounded-2xl p-7 md:p-10 ${featured ? "dark bg-[#123c2a] text-foreground" : "border border-border bg-muted"}`}
              >
                <h3 className="text-base font-medium text-muted-foreground">{cs.industry}</h3>
                <p className={`mt-4 text-6xl font-medium tracking-[-0.04em] tabular-nums md:text-8xl ${featured ? "text-cta" : "text-primary"}`}>
                  {value}
                </p>
                <p className="mt-1 text-xl text-foreground">{label.join(" ")}</p>
                <dl className="mt-10">
                  {(
                    [
                      ["Problem", cs.challenge],
                      ["What we did", cs.solution],
                      ["Result", cs.result],
                    ] as const
                  ).map(([term, detail]) => (
                    <div key={term} className="grid gap-1 border-t border-foreground/15 py-5 sm:grid-cols-[110px_1fr] sm:gap-5">
                      <dt className="text-sm font-semibold text-foreground">{term}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
        <a
          href="#audit"
          className="group mt-10 inline-flex h-12 items-center gap-2 rounded-lg bg-cta px-6 font-semibold text-cta-foreground transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          Get my free audit
          <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
