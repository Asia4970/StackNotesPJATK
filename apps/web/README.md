# RTE3 WEB

Projekt startowy do drugiej części zajęć RTE3.

Stack: **React 19 + TypeScript + Vite + Tailwind CSS v4 + Biome**

## Start

Wymagany Node.js 22+.

```bash
npm install
npm run dev
```

## Skrypty

| Komenda             | Opis                                                        |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | serwer deweloperski z hot reload                            |
| `npm run build`     | sprawdzenie typów + build produkcyjny do `dist/`            |
| `npm run preview`   | podgląd builda produkcyjnego                                |
| `npm run typecheck` | tylko sprawdzenie typów TypeScript                          |
| `npm run lint`      | linter Biome                                                |
| `npm run format`    | formatowanie kodu (Biome)                                   |
| `npm run check`     | lint + format + sortowanie importów, z automatyczną naprawą |

## Struktura

```
src/
  main.tsx          punkt wejścia
  App.tsx           główny komponent
  index.css         import Tailwinda
  styles/theme.css  własne kolory/fonty Tailwinda (@theme)
  types.ts          wspólne typy
  data/api.ts       komunikacja z API
```

## Edytor

W VS Code zainstaluj rekomendowane rozszerzeniae Tailwind CSS IntelliSense
