---
name: casulo
description: Use when building or changing an interface in a project that has the Casulo MCP server. Covers finding a component, adapting it and checking it.
---

# Build with Casulo

## Find

1. Call `search_components` with what the interface needs, such as "date picker" or "bar chart". Describe the need, not a product name.
2. Read the format of each result. Choose "React" for a React project. Choose "HTML snippet" for a plain page. A "full HTML document" runs in its own page or iframe.
3. Call `get_component` with the slug. Read "When to use it" and "Alternatives" before you decide.
4. If nothing matches, build the piece yourself in the same style instead of forcing a poor match.

## Add

- React: call `add_component`. It writes the files to `components/casulo` and never replaces a file you have changed. Then install the packages it names, import `foundation.css` once and start from the example. Next.js needs `"use client"` in the first line of a file with state. Keep the LICENSE file.
- HTML: copy the code from `get_component`.

## Adapt

- Keep the behaviour. Change the copy, the data and the colours. Use one accent on a screen, the one the project already has.
- React: put the colours in a file of the project, loaded after `foundation.css`. Set `--casulo-accent`, `--casulo-accent-strong`, `--casulo-accent-foreground`, `--casulo-link-accent` and `--casulo-control-on` for the accent, `--casulo-radius-control` for the corners and `--casulo-font` for the font. Never edit `foundation.css`.
- React: the dark version follows `data-theme="dark"` or `class="dark"` on the `html` element. Use the one the project already has.
- HTML: replace the blue in the `style` block and keep the class prefix. Reuse the font, spacing and corners of the project.
- When you use an HTML component in a React project, turn inline handlers into props and state.
- Replace sample text and numbers with real data. Never ship the sample content.

## Check

- Every control works with the keyboard and shows a visible focus ring.
- Controls that carry only an icon have an accessible name.
- Text has a contrast of at least 4.5 to 1.
- Touch targets are about 44 pixels high.
- Animations stop when `prefers-reduced-motion` is set to reduce.
- The layout holds at 360 pixels wide, with no sideways scroll.
