export default function SectionHeading({ title, intro }: { title: React.ReactNode; intro?: string }) {
  return (
    <div className="mb-12 grid gap-5 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10">
      <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance text-foreground md:text-[56px] lg:col-span-7">
        {title}
      </h2>
      {intro && (
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">{intro}</p>
      )}
    </div>
  );
}
