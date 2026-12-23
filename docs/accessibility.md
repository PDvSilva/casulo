# Accessibility

What we check in every component, and what is left for you.

## What we check

- Every component passes an automated check against WCAG 2.1 AA (axe) in the state its preview opens in.
- Everything that can be dragged, thrown or held also works from the keyboard, except drawing a signature. The keys are on each page.
- Focus is always visible when people use the keyboard.
- The colour of a state comes with a word, an icon or a shape.
- Text in the dark and light versions has a contrast of at least 4.5 to 1.

## What is left for you

- Give icon-only buttons a name with `aria-label`.
- Write labels that say what happens, such as “Delete order” instead of “OK”.
- Check the contrast again when you change the colours. [The colour page](https://casulo.dev/docs/theming) warns you when the accent is too light for its text.
- Try each screen with the keyboard and with a screen reader. Automated checks find only part of the problems.

## Found a problem?

Tell us which component, browser and assistive technology you use. [Write to us](https://casulo.dev/#contact).
