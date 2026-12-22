import LeadForm from "./LeadForm";

export default function AuditSection() {
  return (
    <section id="audit" className="scroll-mt-20 bg-cta py-24 text-cta-foreground md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance text-cta-foreground md:text-[64px]">
            Find out what is costing you enquiries
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            Send us your details and we will review your website, search visibility and ads. You get a
            prioritised list of fixes, whether or not you hire us.
          </p>
          <p className="mt-8">
            Or message us on{" "}
            <a href="https://wa.me/919211074113" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              WhatsApp
            </a>{" "}
            or call{" "}
            <a href="tel:+919211074113" className="font-semibold underline underline-offset-4">
              +91 92110 74113
            </a>
            .
          </p>
        </div>
        <div className="light rounded-2xl bg-card p-6 text-foreground shadow-[0_24px_48px_-24px_rgb(60,40,0,0.45)] md:p-8 lg:col-span-5 lg:col-start-8">
          <LeadForm idPrefix="footer" />
        </div>
      </div>
    </section>
  );
}
