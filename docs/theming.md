# Colours and theme

Every React component reads the same variables. Change them once and the whole library follows.

## Try your colour

The page has an editor: pick a colour and the roundness of the corners, and it writes the CSS. The main variables are `--casulo-accent`, `--casulo-accent-foreground`, `--casulo-link-accent`, `--casulo-control-on` and `--casulo-radius-control`.

## Where to put it

Paste the result after the import of `foundation.css`, in a file of your own. That way you can update the library without losing your colours.

## Light and dark

The components are light by default. Set `data-theme="dark"` or `class="dark"` on the `html` element for the dark version. You can change it while the page is open.

## Variables

These are the ones people change most. Press a name to copy it.

- Surfaces: `--casulo-background` (#fcfcfc light, #050506 dark), `--casulo-surface` (#ffffff light, #0f0f11 dark), `--casulo-surface-raised` (#ffffff light, #161619 dark), `--casulo-surface-muted` (#f6f6f6 light, #1f1f23 dark)
- Text: `--casulo-foreground` (#171717 light, #f2f2f4 dark), `--casulo-text-secondary` (#525252 light, #b4b4bd dark), `--casulo-text-muted` (#696969 light, #9a9aa5 dark)
- Lines: `--casulo-border-subtle` (#f4f4f4 light, #1f1f23 dark), `--casulo-border` (#ececec light, #2a2a2f dark), `--casulo-border-strong` (#d9d9d9 light, #44444c dark)
- Accent: `--casulo-accent` (#2f5cec light, #3a68f2 dark), `--casulo-accent-strong` (#2348c4 light, #a9c4ff dark), `--casulo-link-accent` (#2f5cec light, #8fb4ff dark), `--casulo-control-on` (#2f5cec light, #4775f5 dark)
- Meaning: `--casulo-success` (#00812e light, #52d678 dark), `--casulo-warning` (#af6200 light, #ffbc36 dark), `--casulo-danger` (#cd1526 light, #ff6e6e dark), `--casulo-info` (#2f5cec light, #8fb4ff dark)

## Font

Most text takes the font of your page. Titles and some fields use Arial until you set `--casulo-font`, so give it the same font:

theme.css

```
:root { --casulo-font: "Your Font", system-ui, sans-serif; }
```

## HTML components

These have no variables. Their colours are in the `style` block, next to the code that uses them. Ask your agent to replace the blue with your own colour, or search for the hex value.

They follow the colour scheme of the page they are in. Add the line below for the dark version, or use `light dark` to follow the device. A few of them are scenes with a dark background of their own.

style.css

```
:root { color-scheme: dark; }
```
