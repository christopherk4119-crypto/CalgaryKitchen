import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  dark?: boolean;
  className?: string;
  id?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", as = "h2", dark, className = "", id }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>{eyebrow}</p> : null}
      <H
        id={id}
        className={`mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.85rem)] leading-[1.12] ${dark ? "text-white" : "text-charcoal"}`}
      >
        {title}
      </H>
      <span className={`rule-gold mt-5 ${center ? "mx-auto" : ""}`} aria-hidden />
      {intro ? (
        <div className={`mt-5 text-[1.0625rem] leading-relaxed ${dark ? "text-white/80" : "text-stone"}`}>{intro}</div>
      ) : null}
    </div>
  );
}
