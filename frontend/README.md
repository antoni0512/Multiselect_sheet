# Regression Report Console

Multi-sheet regression test report viewer built with **React 19 + Vite + TailwindCSS + shadcn/ui**.

## Run

```bash
yarn install
yarn start      # dev server on http://localhost:3000
yarn build      # production build → ./build
yarn preview    # preview the production build
```

## Structure

- `src/data/mockData.js` — sheet definitions (`id`, `label`, `columns`, `rows`)
- `src/components/dashboard/TabsBar.jsx` — horizontal sheet tab navigation
- `src/components/dashboard/SheetView.jsx` — generic table renderer with search + CSV export
- `src/components/dashboard/StatusBadge.jsx` — colored status pills
- `src/components/ui/*` — shadcn/ui primitives

## Wiring real data

Replace the static `SHEETS` array in `src/data/mockData.js` with a fetch from your backend. Each sheet only needs:

```js
{
  id: "unique-id",
  label: "Display Label",
  description: "Optional subtitle",
  columns: [{ key, header, align?, mono?, tone? }],
  rows:    [{ key: value, ... }],
}
```
