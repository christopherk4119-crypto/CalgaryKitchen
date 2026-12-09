import SectionHeading from "./SectionHeading";

export default function ProcessSteps({
  steps,
  eyebrow = "How it works",
  title,
  className = "bg-sand",
  id = "process",
}: {
  steps: { title: string; text: string }[];
  eyebrow?: string;
  title: string;
  className?: string;
  id?: string;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className={`py-20 md:py-24 ${className}`}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} title={title} id={`${id}-heading`} />
        <ol className={`mt-14 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 ${steps.length === 4 ? "lg:grid-cols-4" : steps.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
          {steps.map((s, i) => (
            <li key={s.title} className="bg-white p-7" data-reveal>
              <span className="font-heading text-4xl font-light text-gold" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg text-charcoal">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-stone">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
