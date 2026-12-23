# Installation

Set up a React project and add your first component. The HTML components need none of this.

## What you need

- React 19 and TypeScript.
- CSS modules. Next.js and Vite support them without setup.
- The `@` alias, so `@/components` leads to your components folder.

## Next.js

Terminal

```
npx create-next-app@latest my-app --typescript
```

The `@` alias comes ready. Replace the text of `app/globals.css`, because the original paints the welcome page:

app/globals.css

```
@import "tailwindcss";

body { background: var(--casulo-background); color: var(--casulo-foreground); font-family: var(--casulo-font-body); }
```

The first component you add brings `foundation.css`. Import it in `app/layout.tsx`:

app/layout.tsx

```
import "./globals.css";
import "@/components/casulo/foundation.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
```

A file that uses state or passes functions needs `"use client"` in its first line. The examples on this site already have it.

## Vite

Terminal

```
npm create vite@latest my-app -- --template react-ts
```

Add the alias in two places. In `tsconfig.app.json`, inside `compilerOptions`:

tsconfig.app.json

```
"paths": { "@/*": ["./src/*"] }
```

vite.config.ts

```
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
```

Replace the text of `src/index.css`, because the original paints the welcome page:

src/index.css

```
body { margin: 0; background: var(--casulo-background); color: var(--casulo-foreground); font-family: var(--casulo-font-body); }
```

The first component you add brings `foundation.css`. Import it in `src/main.tsx` and set `data-theme="dark"` on the `html` element of `index.html`:

src/main.tsx

```
import "@/components/casulo/foundation.css";
```

## Add a component

**With your agent.** [Connect the Casulo MCP server](https://casulo.dev/docs/agents) and ask in your own words. The agent writes the files and tells you which packages to install.

**With the shadcn CLI.** Save this `components.json` in the root of your project. If you have one, add only the `registries` part. With Vite, change `css` to `src/index.css` and `rsc` to `false`.

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tailwind": { "css": "app/globals.css", "baseColor": "neutral" },
  "aliases": { "components": "@/components", "utils": "@/lib/utils" },
  "registries": { "@casulo": "https://casulo.dev/r/{name}.json" }
}
```

```sh
npx shadcn@latest add @casulo/button
```

The full address works without the `registries` part:

```sh
npx shadcn@latest add https://casulo.dev/r/button.json
```

**By hand.** Open the Code tab of a component and copy each file to the path it shows. Install the packages listed under Installation.

## What it changes in your project

- New files go to `components/casulo`. Nothing outside that folder changes.
- All shared variables start with `--casulo-`, so they do not clash with Tailwind, shadcn or your own.
- `foundation.css` adds the variables and draws an outline on the control that has keyboard focus, in the whole page. Set `--casulo-focus-outline: transparent` on the parts where you draw your own.

## Updates

Nothing in your project changes on its own. To take a newer version, add the component again and compare the files before you replace yours. The `add_component` tool never replaces a file you have changed.
