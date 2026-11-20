// REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE
// Simplified thin-line house mark (house outline + kitchen cabinets inside).
// The same paths are used for the favicon (app/icon.svg) and apple-touch-icon.

type Props = {
  className?: string;
  roof?: string;
  stroke?: string;
  title?: string;
};

export const markPaths = {
  roof: "M5 31 L32 8 L59 31",
  chimney: "M45 19.5 V12 H50 V23.5",
  walls: "M11 26 V56 H53 V26",
  uppers: ["M17 29 H29.5 V37 H17 Z", "M34.5 29 H47 V37 H34.5 Z"],
  counter: "M15 43 H49",
  lowers: "M17 43 V53 H47 V43 M27 43 V53 M37 43 V53",
  handles: "M22 46 V49 M32 46 V49 M42 46 V49 M23.3 33 V34.5 M40.7 33 V34.5",
};

export default function LogoMark({ className, roof = "#B8904F", stroke = "#1E1E1E", title }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path d={markPaths.roof} stroke={roof} strokeWidth={2.6} />
      <path d={markPaths.chimney} stroke={roof} strokeWidth={2} />
      <path d={markPaths.walls} stroke={stroke} strokeWidth={1.8} />
      {markPaths.uppers.map((d) => (
        <path key={d} d={d} stroke={stroke} strokeWidth={1.5} />
      ))}
      <path d={markPaths.counter} stroke={roof} strokeWidth={1.8} />
      <path d={markPaths.lowers} stroke={stroke} strokeWidth={1.5} />
      <path d={markPaths.handles} stroke={stroke} strokeWidth={1.4} />
    </svg>
  );
}
