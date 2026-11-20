import SectionHeading from "./SectionHeading";

export const defaultSteps = [
  {
    title: "Free consultation",
    text: "We visit your home, look at the space and listen to how you actually use your kitchen: what works, what drives you crazy, and what you're dreaming of.",
  },
  {
    title: "Design & quote",
    text: "We put together a layout, material options and a written, line-by-line quote. You'll know what's included, and what isn't, before anything starts.",
  },
  {
    title: "Ordering & scheduling",
    text: "Cabinets, counters and fixtures are ordered and the work is scheduled around their delivery, so your kitchen isn't torn apart longer than it needs to be.",
  },
  {
    title: "Build",
    text: "Demolition, rough-ins, cabinets, counters, backsplash, lighting and finishing. You'll get regular updates and one main point of contact the whole way through.",
  },
  {
    title: "Final walkthrough",
    text: "We walk through every detail with you, fix anything that isn't right, and clean up. Then it's yours to cook in, gather in and enjoy.",
  },
];

export default function ProcessSteps({
  steps = defaultSteps,
  eyebrow = "Our process",
  title = "A clear, calm process from first visit to final walkthrough.",
  className = "bg-sand",
  id = "process",
}: {
  steps?: { title: string; text: string }[];
  eyebrow?: string;
  title?: string;
  className?: string;
  id?: string;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className={`py-20 md:py-24 ${className}`}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} title={title} id={`${id}-heading`} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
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
