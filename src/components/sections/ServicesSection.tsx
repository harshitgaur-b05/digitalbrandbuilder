import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  { name: "Websites", href: "/services/websites", desc: "Fast, mobile-friendly websites built to turn visitors into enquiries." },
  { name: "SEO", href: "/services/seo", desc: "Get found on Google, Maps and AI answer engines by people ready to buy." },
  { name: "Performance marketing", href: "/services/marketing", desc: "Google and Meta ad campaigns, tracked back to the enquiries they bring." },
  { name: "Social media", href: "/services/social-media", desc: "Planned, consistent content that keeps your brand in front of buyers." },
  { name: "Ecommerce", href: "/services#ecommerce", desc: "Shopify and custom stores with a checkout that does not lose people." },
  { name: "Brand identity", href: "/services/brand-presence", desc: "Logo, typography and guidelines so you look the same everywhere." },
];

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading title="What we do" intro="One team for your website, search, ads and brand, so nothing falls between agencies." />
        <ul className="border-t border-foreground/80">
          {services.map(({ name, href, desc }) => (
            <li key={name} className="border-b border-border">
              <Link
                href={href}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 transition-colors duration-150 hover:bg-muted md:grid-cols-12 md:px-4"
              >
                <h3 className="text-2xl font-medium tracking-tight text-foreground md:col-span-5 md:text-[32px]">{name}</h3>
                <p className="col-start-1 max-w-md leading-relaxed text-muted-foreground md:col-span-6 md:col-start-6">{desc}</p>
                <span className="col-start-2 row-span-2 row-start-1 flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-[background-color,border-color,color,transform] duration-200 ease-out group-hover:rotate-45 group-hover:border-cta group-hover:bg-cta group-hover:text-cta-foreground md:col-start-12 md:row-span-1 md:justify-self-end">
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
