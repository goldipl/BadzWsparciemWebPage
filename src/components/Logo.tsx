import Link from "next/link";
import { useId } from "react";

/*
 * Znak marki: dwie kapsuły – rodzeństwo – opierają się o siebie i razem tworzą serce.
 * Część wspólna ma kształt kropli i wypełniają ją tęczowe pasy z logotypu „WSPARCIEM”.
 * Geometria: kapsuły r = 12, nachylone o 40° od pionu, długość osi 1,8 r.
 */
const LEFT = "M35.08 20.83L21.19 4.29A12 12 0 0 0 2.81 19.71L16.69 36.26A12 12 0 0 0 35.08 20.83Z";
const RIGHT = "M35.08 36.26L48.96 19.71A12 12 0 0 0 30.58 4.29L16.69 20.83A12 12 0 0 0 35.08 36.26Z";
const DROP = "M25.88 9.88L35.08 20.83A12 12 0 1 1 16.69 20.83Z";
const DROP_TOP = 9.88;
const DROP_BOTTOM = 40.55;

const RAINBOW = ["red", "orange", "yellow", "green", "blue", "violet"] as const;

export function LogoMark({ inverted = false, className = "" }: { inverted?: boolean; className?: string }) {
  const gradientId = `bw-rainbow-${useId().replace(/[^\w-]/g, "")}`;

  return (
    // Kształt sięga krawędzi 0…51,77 × 0…40,55 – margines w viewBox i overflow-visible,
    // żeby przeglądarka nie ścinała wygładzonych szczytów łuków.
    <svg viewBox="-1 -1 53.77 42.55" className={`overflow-visible ${className}`} aria-hidden focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1={DROP_TOP} x2="0" y2={DROP_BOTTOM} gradientUnits="userSpaceOnUse">
          {RAINBOW.flatMap((color, i) => {
            const stopColor = `var(--color-rainbow-${color})`;
            return [
              <stop key={`${color}-from`} offset={i / 6} style={{ stopColor }} />,
              <stop key={`${color}-to`} offset={(i + 1) / 6} style={{ stopColor }} />,
            ];
          })}
        </linearGradient>
      </defs>
      <path d={LEFT} className={inverted ? "fill-white" : "fill-brand-600"} />
      <path d={RIGHT} className={inverted ? "fill-brand-200" : "fill-cobalt-600"} />
      <path d={DROP} fill={`url(#${gradientId})`} />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="group inline-flex shrink-0 items-center gap-3" aria-label="Bądź Wsparciem – strona główna">
      <LogoMark
        inverted={inverted}
        className="h-9.5 w-auto shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
      />
      <span className="flex flex-col font-brand leading-none uppercase">
        <span
          className={`text-[0.6875rem] font-extrabold tracking-[0.42em] ${inverted ? "text-white" : "text-brand-700"}`}
        >
          Bądź
        </span>
        <span
          className={`mt-1 text-[1.375rem] font-black tracking-[-0.005em] ${inverted ? "text-rainbow" : "text-ink-900"}`}
        >
          Wsparciem
        </span>
      </span>
    </Link>
  );
}
