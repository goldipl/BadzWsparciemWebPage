"use client";

import { useEffect } from "react";

/**
 * Kliknięcie linku do strony, na której już jesteśmy (pozycja w menu, logo),
 * płynnie przewija ją na samą górę – Next.js w takim przypadku zostawia pozycję.
 *
 * Przejścia między podstronami obsługuje Next.js: dzięki `scroll-padding-top` równemu
 * wysokości nagłówka i `data-scroll-behavior` na <html> nowa podstrona otwiera się na górze.
 */
export function ScrollToTop() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;

      const url = new URL(link.href);
      const here = window.location;
      if (url.origin !== here.origin || url.hash) return;

      if (url.pathname === here.pathname && url.search === here.search) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
