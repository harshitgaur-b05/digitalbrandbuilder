import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import LeadForm from "./LeadForm";

// Road angle, trip length and head start for each dot. Uneven on purpose, so they never move in step.
const travellers = [
  [225, 9, 1], [255, 11, 6], [285, 8, 3], [315, 12, 9],
  [195, 10, 7], [345, 13, 2], [255, 11, 0.5], [285, 8, 7],
] as const;

// Connaught Place's rings and radial roads: a nod to Delhi and local search.
// The dots travel inward along the roads and disappear under the form, like enquiries arriving.
function StreetPlan() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-400 -400 800 800"
      fill="none"
      className="pointer-events-none absolute top-[60%] left-1/2 -z-10 size-[1200px] max-w-none -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:left-[calc(100%-256px)] [mask-image:radial-gradient(closest-side,black_70%,transparent)]"
    >
      <g stroke="white" opacity="0.09">
        {[70, 120, 140, 230, 250, 330, 390].map((r) => (
          <circle key={r} r={r} strokeWidth="1.5" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="0" y1="-70" x2="0" y2="-400" strokeWidth={i % 3 === 0 ? 7 : 2} transform={`rotate(${i * 30 + 15})`} />
        ))}
      </g>
      <g className="fill-cta stroke-cta motion-reduce:hidden">
        {travellers.map(([angle, duration, delay]) => (
          <g key={`${angle}-${delay}`} transform={`rotate(${angle})`}>
            <g className="traveller" style={{ animationDuration: `${duration}s`, animationDelay: `-${delay}s` }}>
              <line y1="-4" y2="-22" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
              <circle r="3.5" stroke="none" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="dark relative isolate w-full overflow-hidden bg-[#123c2a] py-10 text-foreground md:py-16">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-x-16 gap-y-8 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <StreetPlan />
        <div className="lg:self-end">
          <h1 className="text-[34px] font-medium leading-[1.05] tracking-[-0.03em] text-balance text-foreground sm:text-5xl lg:text-6xl">
            We build brands that customers <span className="text-cta">find, trust and choose</span>
          </h1>
          <p className="mt-4 max-w-xl text-base sm:mt-6 sm:text-lg leading-relaxed text-white/80">
            Digital Brand Builder is a digital marketing agency in New Delhi. We build your brand through websites, SEO
            and ad campaigns for local businesses and D2C brands.
          </p>
        </div>

        <div className="light enter w-full max-w-md justify-self-center self-center rounded-2xl bg-card p-6 text-foreground shadow-[0_24px_48px_-24px_rgb(0,0,0,0.5)] md:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-end">
          <h2 className="mb-5 text-xl font-semibold text-foreground">Get your free website and SEO audit</h2>
          <LeadForm idPrefix="hero" />
        </div>

        <div className="lg:col-start-1 lg:self-start">
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/919211074113"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cta px-6 text-base font-semibold text-cta-foreground transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              <MessageCircle className="size-4" />
              Instant Chat
            </a>
            {/* Targets the name field so the click focuses the form, even when it is already on screen */}
            <a
              href="#hero-name"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 text-base font-semibold text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-white/10 active:scale-[0.97]"
            >
              Free Site Audit
              <ArrowRight className="size-4" />
            </a>
          </div>

          <a
            href="tel:+919211074113"
            className="group mt-5 flex w-fit min-h-11 items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-cta"
          >
            <Phone className="size-4 transition-transform duration-150 ease-out group-hover:-rotate-12" />
            Prefer to talk? +91 92110 74113
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
