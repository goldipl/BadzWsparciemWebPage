# Bądź Wsparciem

Strona kampanii społecznej Stowarzyszenia Lambda Warszawa dla rodzeństwa osób LGBT+ – jak zrozumieć, wspierać i reagować.

## Technologie

- [Next.js](https://nextjs.org/) (App Router, statyczny eksport)
- React + TypeScript
- Tailwind CSS v4
- [Lucide](https://lucide.dev/) – ikony

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statyczna strona w katalogu out/
```

## Struktura

```
src/
  app/                 # strony (/, /kompendium-wiedzy, /historie, /teczowe-inicjatywy, /pytania)
  components/          # nagłówek, stopka, hero, wspólne elementy UI
  lib/site.ts          # nawigacja i dane kontaktowe
  assets/              # zdjęcia, okładki publikacji, logotypy
```

## Identyfikacja wizualna

Kolorystyka pochodzi z pierwotnej identyfikacji kampanii. Tokeny są zdefiniowane w `src/app/globals.css`.

- **Fiolet → kobalt** (`#622eab` → `#213eb8`) – gradient marki (`bg-brand-gradient`), skale `brand-*` i `cobalt-*`
- **Głęboki fiolet** (`ink-*`) – tekst i ciemne sekcje
- **Tęcza** – `#ff697a` `#ffa947` `#ffdc3f` `#61e048` `#0fb7ff` `#a769ff` (`rainbow-*`, `text-rainbow`, `bg-rainbow`)
- **Kroje** – Plus Jakarta Sans (tekst), Montserrat 800/900 (logotyp i tęczowe napisy)

Znak (`src/components/Logo.tsx`) to dwie kapsuły – rodzeństwo – które opierają się o siebie i tworzą serce;
ich wspólna część, w kształcie kropli, ma tęczowe pasy z logotypu „WSPARCIEM”.
Na jasnym tle znak jest fioletowo-kobaltowy, na ciemnym – biało-lawendowy, a „WSPARCIEM” dostaje tęczowe pasy.

## Deploy

Workflow `.github/workflows/deploy.yml` buduje stronę i publikuje ją na GitHub Pages przy każdym pushu do `master`
(w ustawieniach repozytorium: *Settings → Pages → Source: GitHub Actions*).

## Autor

Marcin Godlewski

## Live :star2:

https://goldipl.github.io/BadzWsparciemWebPage/
