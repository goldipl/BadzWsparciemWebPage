"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Pause, Phone, Play } from "lucide-react";
import { ButtonLink } from "./ui";
import { helpline } from "@/lib/site";
import photo1 from "@/assets/img/rodzenstwo-1.webp";
import photo2 from "@/assets/img/rodzenstwo-2.webp";
import photo3 from "@/assets/img/rodzenstwo-3.webp";

type Slide = {
  label: string;
  title: ReactNode;
  body: string;
  cta: { href: string; label: string };
  more: { href: string; label: string };
  image: StaticImageData;
  alt: string;
  /** Dodatkowe klasy zdjęcia, np. maska wygaszająca twardą krawędź wycinki. */
  imageClass?: string;
  /** Tło slajdu – gradienty przenikają się przy zmianie. */
  bg: string;
};

const slides: Slide[] = [
  {
    label: "Wspieraj",
    title: (
      <>
        Zawsze stoję za Tobą <em className="text-rainbow-yellow not-italic">murem.</em>
      </>
    ),
    body: "Przyjazna przestrzeń dla rodzeństwa osób LGBT+. Podpowiadamy, jak zrozumieć brata lub siostrę, dać mu/jej wsparcie, a kiedy trzeba – zareagować.",
    cta: { href: "#zrozum", label: "Jak mogę pomóc?" },
    more: { href: "/kompendium-wiedzy/", label: "Kompendium wiedzy" },
    image: photo1,
    alt: "Troje uśmiechniętych młodych ludzi – rodzeństwo obejmujące się nawzajem",
    bg: "radial-gradient(90% 80% at 88% 100%, #a769ff 0%, transparent 60%), linear-gradient(140deg, #622eab 0%, #4a35b0 50%, #213eb8 100%)",
  },
  {
    label: "Zrozum",
    title: (
      <>
        To wciąż ta sama <em className="text-rainbow-blue not-italic">osoba.</em>
      </>
    ),
    body: "Nie tracisz brata ani siostry – tracisz jedynie swoje wcześniejsze wyobrażenie. Wysłuchaj, zadawaj pytania i zachowaj otwarty umysł.",
    cta: { href: "#zrozum", label: "Od czego zacząć?" },
    more: { href: "/pytania/", label: "Pytania i odpowiedzi" },
    image: photo2,
    alt: "Dwóch uśmiechniętych braci – jeden siedzi, drugi opiera dłonie na jego ramionach",
    bg: "radial-gradient(90% 80% at 88% 100%, #3740c0 0%, transparent 65%), linear-gradient(150deg, #150a30 0%, #310d68 40%, #622eab 100%)",
  },
  {
    label: "Reaguj",
    title: (
      <>
        Czyny znaczą więcej niż <em className="text-rainbow-red not-italic">słowa.</em>
      </>
    ),
    body: "Przerywaj krzywdzące komentarze, edukuj innych i świeć przykładem – również w sieci. Twoje rodzeństwo to zauważy.",
    cta: { href: "#reaguj", label: "Jak reagować?" },
    more: { href: "/teczowe-inicjatywy/", label: "Tęczowe inicjatywy" },
    image: photo3,
    alt: "Dwie uśmiechnięte siostry – jedna siedzi na granatowym fotelu, druga obok niej",
    imageClass: "[mask-image:linear-gradient(to_right,transparent,black_16%)]",
    bg: "radial-gradient(90% 80% at 88% 100%, rgb(255 105 122 / 0.55) 0%, transparent 55%), linear-gradient(140deg, #2a31a1 0%, #4f2391 55%, #7a0dc4 100%)",
  },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const count = slides.length;
  const halted = paused || hovered || keyboardFocus;
  const go = (i: number) => setActive((i + count) % count);

  return (
    <section
      aria-roledescription="karuzela"
      aria-label="Bądź Wsparciem – najważniejsze przesłania kampanii"
      className="relative isolate flex min-h-[calc(100svh-4.8125rem)] overflow-hidden text-white portrait:min-h-0"
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setKeyboardFocus(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setKeyboardFocus(false);
      }}
      onTouchStart={(e) => {
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Tła – osobna warstwa na slajd, bo gradientów nie da się płynnie animować */}
      {slides.map((s, i) => (
        <div
          key={s.label}
          aria-hidden
          className={`absolute inset-0 -z-10 transition-opacity duration-[1400ms] ease-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: s.bg }}
        />
      ))}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(21_10_48/0.35),transparent_60%)]"
      />
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-25 mix-blend-overlay" />

      <div className="container-page flex flex-1 flex-col lg:flex-row">
        <div
          className="flex flex-1 flex-col pt-10 lg:w-1/2 lg:flex-none lg:pt-12 lg:pr-12 lg:pb-10"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
        >
          <h1 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold tracking-normal text-white">
            <span className="tracking-[0.18em] uppercase">Bądź Wsparciem</span>
            <span aria-hidden className="h-px w-8 bg-white/40" />
            <span className="font-medium text-white/70">kampania dla rodzeństwa osób LGBT+</span>
          </h1>

          <div className="grid flex-1 content-center py-8 sm:py-10 lg:py-14" aria-live={halted ? "polite" : "off"}>
            {slides.map((s, i) => {
              const isActive = i === active;
              const reveal = `transition-[opacity,translate] duration-300 ease-out group-data-[active=true]:duration-700 ${
                isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`;
              return (
                <div
                  key={s.label}
                  role="group"
                  aria-roledescription="slajd"
                  aria-label={`${i + 1} z ${count}: ${s.label}`}
                  data-active={isActive}
                  inert={!isActive}
                  className="group [grid-area:1/1]"
                >
                  <h2 className={`text-[clamp(2.5rem,4.6vw,4.5rem)] leading-[0.98] text-white ${reveal}`}>{s.title}</h2>
                  <p
                    className={`mt-5 max-w-md text-base leading-relaxed sm:mt-6 sm:text-lg text-white/85 group-data-[active=true]:delay-100 ${reveal}`}
                  >
                    {s.body}
                  </p>
                  <div className={`mt-7 flex flex-wrap gap-3 sm:mt-8 group-data-[active=true]:delay-200 ${reveal}`}>
                    <ButtonLink href={s.cta.href} variant="light">
                      {s.cta.label}
                      <ArrowDown className="size-4" aria-hidden />
                    </ButtonLink>
                    <ButtonLink href={s.more.href} variant="ghost" className="max-sm:hidden">
                      {s.more.label}
                      <ArrowRight className="size-4" aria-hidden />
                    </ButtonLink>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href={`tel:${helpline.tel}`}
            className="inline-flex items-center gap-2.5 self-start text-sm text-white/80 transition-colors hover:text-white"
          >
            <Phone className="size-4" aria-hidden />
            <span>
              Telefon Zaufania <strong className="font-bold text-white">{helpline.display}</strong>
              <span className="text-white/60 max-sm:hidden"> · {helpline.hours}</span>
            </span>
          </a>

          <div className="mt-5 flex items-end gap-4 border-t border-white/15 pt-4 pb-5 sm:mt-6 sm:pt-5 sm:pb-6 lg:pb-0">
            <ol className="grid flex-1 grid-cols-3 gap-3 sm:gap-6">
              {slides.map((s, i) => {
                const isActive = i === active;
                return (
                  <li key={s.label}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Pokaż slajd ${i + 1}: ${s.label}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group/tab block w-full py-1 text-left"
                    >
                      <span className="flex items-baseline gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                        <span className="text-white/50 tabular-nums max-sm:hidden">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          className={`truncate transition-colors ${
                            isActive ? "text-white" : "text-white/60 group-hover/tab:text-white"
                          }`}
                        >
                          {s.label}
                        </span>
                      </span>
                      <span className="mt-3 block h-0.5 overflow-hidden rounded-full bg-white/25">
                        {isActive && (
                          <span
                            key={active}
                            className="animate-hero-progress block h-full origin-left bg-white"
                            style={{ animationPlayState: halted ? "paused" : "running" }}
                            onAnimationEnd={() => go(active + 1)}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Wznów automatyczne przewijanie" : "Zatrzymaj automatyczne przewijanie"}
              className="grid size-10 shrink-0 place-items-center rounded-full text-white ring-1 ring-white/35 transition-colors hover:bg-white/10 hover:ring-white/70 motion-reduce:hidden"
            >
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Zdjęcia: na mobile pod treścią, na desktopie przyklejone do prawej i dolnej krawędzi ekranu */}
        <div className="relative -mx-5 h-64 sm:-mx-8 sm:h-[26rem] lg:absolute lg:right-0 lg:bottom-0 lg:mx-0 lg:h-[min(88%,54rem)] lg:w-1/2">
          {slides.map((s, i) => (
            <Image
              key={s.label}
              src={s.image}
              alt={s.alt}
              aria-hidden={i !== active}
              priority={i === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`absolute right-0 bottom-0 h-auto max-h-full w-auto max-w-full origin-bottom-right drop-shadow-[0_30px_40px_rgb(21_10_48/0.35)] transition-[opacity,translate,scale] duration-[1100ms] ease-out ${
                s.imageClass ?? ""
              } ${
                i === active ? "translate-x-0 scale-100 opacity-100" : "translate-x-10 scale-[0.98] opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
