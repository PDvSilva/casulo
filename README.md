<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo-dark.svg">
  <img src="logo-light.svg" alt="Casulo" height="56">
</picture>

158 free interface components your coding agent can find, copy and adapt.

- **24 in plain HTML, CSS and JavaScript.** Nothing to install.
- **134 in React and TypeScript.** The files go into your project and stay yours.

[See them all](https://casulo.dev/components) with live previews in light and dark.

## Add a component

**With your agent.** Save [casulo-mcp.mjs](casulo-mcp.mjs) in your project and connect it. It needs Node.js 20 or newer, runs on your machine and sends nothing anywhere.

```sh
claude mcp add casulo -- node ./casulo-mcp.mjs
```

Then ask in your own words: "Add a date picker to the booking form." [Set up other agents](https://casulo.dev/docs/agents).

**With the shadcn CLI.**

```sh
npx shadcn@latest add https://casulo.dev/r/button.json
```

**By hand.** Copy a file from [html](html), or the files of a React component from [components/casulo](components/casulo). [Installation guide](docs/installation.md).

## Components

### Casulo originals

- [Light dial](https://casulo.dev/components/dial): Rotary knob that glows brighter as the value rises. Works by drag and arrow keys. [Code](html/dial.html)
- [Punch card](https://casulo.dev/components/punch): Loyalty card with spots you punch out for real. Press again to undo. [Code](html/punch.html)
- [Approval stamp](https://casulo.dev/components/stamp): Document card that gets an ink stamp when approved. Press again to undo. [Code](html/stamp.html)
- [Split-flap board](https://casulo.dev/components/flap): Departure board that flips letter by letter to the next word. [Code](html/flap.html)
- [Folding card](https://casulo.dev/components/fold): Card folded in half that opens along its crease. [Code](html/fold.html)
- [Folder tabs](https://casulo.dev/components/folders): Folders that come to the front and colour the sheet. Built on native radios. [Code](html/folders.html)

### Casulo examples

- [Glow button](https://casulo.dev/components/glow): Primary button with a glow that toggles to a saved state. [Code](html/glow.html)
- [Switch](https://casulo.dev/components/switch): On and off switch built on a native checkbox. [Code](html/switch.html)
- [Circular progress](https://casulo.dev/components/ring): Circular progress ring with a percentage in the middle. [Code](html/ring.html)
- [Volume control](https://casulo.dev/components/volume): Labelled range slider that shows its current value. [Code](html/volume.html)
- [Plan selector](https://casulo.dev/components/plan): Plan card that swaps between monthly and annual prices. [Code](html/plan.html)
- [Task list](https://casulo.dev/components/tasks): To-do card that strikes through completed items. [Code](html/tasks.html)
- [Traffic dashboard](https://casulo.dev/components/stats): Small analytics card with a bar chart and a period button. [Code](html/stats.html)
- [Revenue trend](https://casulo.dev/components/trend): Monthly revenue bar chart with a year selector and clickable bars. [Code](html/trend.html)
- [Activity indicator](https://casulo.dev/components/pulse): Animated bars that show ongoing activity. [Code](html/pulse.html)
- [Holographic card](https://casulo.dev/components/holo): Card with a holographic gradient that tilts on hover. [Code](html/holo.html)
- [Quick search](https://casulo.dev/components/lookup): Search field that filters a short list as you type. [Code](html/lookup.html)
- [Calendar](https://casulo.dev/components/calendar): Month calendar with day selection and arrow key navigation. [Code](html/calendar.html)
- [Global routes](https://casulo.dev/components/routes): Dotted globe with animated routes. Drag it or pick a city. [Code](html/routes.html)
- [Vinyl player](https://casulo.dev/components/vinyl): Music player with a spinning record and generated sound. [Code](html/vinyl.html)
- [Particle sculpture](https://casulo.dev/components/particles): Particle sculpture that morphs between three shapes. [Code](html/particles.html)
- [Automation workflow](https://casulo.dev/components/workflow): Node diagram that runs through its steps when started. [Code](html/workflow.html)
- [3D terrain](https://casulo.dev/components/terrain): Animated 3D line terrain with an altitude slider. [Code](html/terrain.html)
- [Holographic boarding pass](https://casulo.dev/components/ticket): Boarding pass that tilts with the pointer and flips on click. [Code](html/ticket.html)

### Actions

- [Button](https://casulo.dev/components/button): Four weights and three sizes, with a loading state built in. [Code](components/casulo/button/button.tsx)
- [Action button](https://casulo.dev/components/action-button): Runs a task and shows its progress and result inside the button. [Code](components/casulo/action-button/action-button.tsx)
- [Action swap](https://casulo.dev/components/action-swap): One button that remembers which of its two states is on. [Code](components/casulo/action-swap/action-swap.tsx)
- [Split button](https://casulo.dev/components/split-button): A main action with its alternatives one click away. [Code](components/casulo/split-button/split-button.tsx)
- [Button group](https://casulo.dev/components/button-group): A row of actions that share one frame. [Code](components/casulo/button-group/button-group.tsx)
- [Floating button group](https://casulo.dev/components/floating-button-group): A small toolbar that hovers over the content. [Code](components/casulo/floating-button-group/floating-button-group.tsx)
- [Dropdown menu](https://casulo.dev/components/dropdown-menu): A list of actions that opens from a button. [Code](components/casulo/dropdown-menu/dropdown-menu.tsx)
- [Context menu](https://casulo.dev/components/context-menu): Actions for the item under the pointer, on right-click or from the keyboard. [Code](components/casulo/context-menu/context-menu.tsx)
- [Copy button](https://casulo.dev/components/copy-button): Puts a value on the clipboard and says so. [Code](components/casulo/copy-button/copy-button.tsx)
- [Hold to confirm](https://casulo.dev/components/hold-to-confirm): Fills up while pressed and acts only when full. [Code](components/casulo/hold-to-confirm/hold-to-confirm.tsx)
- [Confirm morph](https://casulo.dev/components/confirm-morph): Asks “are you sure?” in the place of the button. [Code](components/casulo/confirm-morph/confirm-morph.tsx)
- [Icon morph](https://casulo.dev/components/icon-morph): Icons that change shape between two states. [Code](components/casulo/icon-morph/icon-morph.tsx)
- [Reactions](https://casulo.dev/components/reactions): Emoji-style responses with a running count. [Code](components/casulo/reactions/reactions.tsx)
- [Swipe actions](https://casulo.dev/components/swipe-actions): List rows that slide aside to show what you can do. [Code](components/casulo/swipe-actions/swipe-actions.tsx)
- [Theme switcher](https://casulo.dev/components/theme-switch): Goes from light to dark with a sweep across the page. [Code](components/casulo/theme-switch/theme-switch.tsx)
- [User menu](https://casulo.dev/components/user-menu): The account menu, opened from a portrait. [Code](components/casulo/user-menu/user-menu.tsx)

### Inputs

- [Input](https://casulo.dev/components/input): A text field with its label, hint and error in one piece. [Code](components/casulo/input/input.tsx)
- [Textarea](https://casulo.dev/components/textarea): A taller field for longer answers. [Code](components/casulo/textarea/textarea.tsx)
- [Select](https://casulo.dev/components/select): A menu for picking one option. [Code](components/casulo/select/select.tsx)
- [Morph select](https://casulo.dev/components/morph-select): A select that unfolds from its own trigger. [Code](components/casulo/morph-select/morph-select.tsx)
- [Combobox](https://casulo.dev/components/combobox): A field that narrows a long list as you type. [Code](components/casulo/combobox/combobox.tsx)
- [Multi-select](https://casulo.dev/components/multi-select): Pick several options and see them as chips. [Code](components/casulo/multi-select/multi-select.tsx)
- [Tag input](https://casulo.dev/components/tag-input): Type, press Enter and get a chip. [Code](components/casulo/tag-input/tag-input.tsx)
- [Checkbox](https://casulo.dev/components/checkbox): A box to tick, with a drawn check mark. [Code](components/casulo/checkbox/checkbox.tsx)
- [Radio group](https://casulo.dev/components/radio-group): All the options in view, one of them chosen. [Code](components/casulo/radio-group/radio-group.tsx)
- [Radio cards](https://casulo.dev/components/radio-cards): Radio buttons with room for a description. [Code](components/casulo/radio-cards/radio-cards.tsx)
- [Switch](https://casulo.dev/components/switch-react): An on and off control that slides. [Code](components/casulo/switch/switch.tsx)
- [Segmented control](https://casulo.dev/components/segmented-control): Names side by side with a marker that moves. [Code](components/casulo/segmented-control/segmented-control.tsx)
- [Toggle group](https://casulo.dev/components/toggle-group): Buttons that stay down, alone or together. [Code](components/casulo/toggle-group/toggle-group.tsx)
- [Chip group](https://casulo.dev/components/chip-group): Small filters that fill in when picked. [Code](components/casulo/chip-group/chip-group.tsx)
- [Slider](https://casulo.dev/components/slider): A track with one or two thumbs. [Code](components/casulo/slider/slider.tsx)
- [Elastic slider](https://casulo.dev/components/elastic-slider): A track that gives a little when you pull too far. [Code](components/casulo/elastic-slider/elastic-slider.tsx)
- [Ruler slider](https://casulo.dev/components/ruler-slider): Drag a scale under a fixed marker. [Code](components/casulo/ruler-slider/ruler-slider.tsx)
- [Range histogram slider](https://casulo.dev/components/range-histogram-slider): Two thumbs under a chart of the results. [Code](components/casulo/range-histogram-slider/range-histogram-slider.tsx)
- [Number field](https://casulo.dev/components/number-field): A number with minus and plus on its sides. [Code](components/casulo/number-field/number-field.tsx)
- [Money input](https://casulo.dev/components/money-input): An amount that formats itself, with its currency. [Code](components/casulo/money-input/money-input.tsx)
- [Phone input](https://casulo.dev/components/phone-input): A number with its country code and flag. [Code](components/casulo/phone-input/phone-input.tsx)
- [OTP input](https://casulo.dev/components/otp-input): One box for each digit of a code. [Code](components/casulo/otp-input/otp-input.tsx)
- [Password strength](https://casulo.dev/components/password-strength): A password field that lists what is missing. [Code](components/casulo/password-strength/password-strength.tsx)
- [Date picker](https://casulo.dev/components/date-picker): A field that opens a month to choose from. [Code](components/casulo/date-picker/date-picker.tsx)
- [Date range picker](https://casulo.dev/components/date-range-picker): Two months open together to mark a period. [Code](components/casulo/date-range-picker/date-range-picker.tsx)
- [Calendar](https://casulo.dev/components/calendar-react): A month laid out as a grid of days. [Code](components/casulo/calendar/calendar.tsx)
- [Time picker](https://casulo.dev/components/time-picker): A list of times that opens from a field. [Code](components/casulo/time-picker/time-picker.tsx)
- [Color picker](https://casulo.dev/components/color-picker): A panel to mix a colour or type its code. [Code](components/casulo/color-picker/color-picker.tsx)
- [File dropzone](https://casulo.dev/components/file-dropzone): An area that takes dropped files and lists them. [Code](components/casulo/file-dropzone/file-dropzone.tsx)
- [Inline edit](https://casulo.dev/components/inline-edit): Text that turns into a field when you press it. [Code](components/casulo/inline-edit/inline-edit.tsx)
- [Signature pad](https://casulo.dev/components/signature-pad): Draw a signature and save it as an image. [Code](components/casulo/signature-pad/signature-pad.tsx)
- [Rating](https://casulo.dev/components/rating): A row of stars to fill in. [Code](components/casulo/rating/rating.tsx)
- [Rich text editor](https://casulo.dev/components/rich-text-editor): Write with headings, lists and links, without a heavy editor. [Code](components/casulo/rich-text-editor/rich-text-editor.tsx)
- [Billing toggle](https://casulo.dev/components/billing-toggle): Switches between two billing periods and rolls the price. [Code](components/casulo/billing-toggle/billing-toggle.tsx)
- [Password field](https://casulo.dev/components/password-field): A password with an eye to show it. [Code](components/casulo/password-field/password-field.tsx)
- [Search field](https://casulo.dev/components/search-field): A search box with a clear button. [Code](components/casulo/search-field/search-field.tsx)
- [Expanding search](https://casulo.dev/components/expanding-search): An icon that opens into a search box with results. [Code](components/casulo/expanding-search/expanding-search.tsx)
- [Form field](https://casulo.dev/components/form-field): A frame that gives any control its label and messages. [Code](components/casulo/form-field/form-field.tsx)
- [Scrub input](https://casulo.dev/components/scrub-input): Drag sideways to change a number, or type a sum. [Code](components/casulo/scrub-input/scrub-input.tsx)
- [Mention input](https://casulo.dev/components/mention-input): A comment box that suggests names after an @. [Code](components/casulo/mention-input/mention-input.tsx)
- [Shortcut recorder](https://casulo.dev/components/shortcut-recorder): Press the keys and it writes the shortcut. [Code](components/casulo/shortcut-recorder/shortcut-recorder.tsx)

### Navigation

- [Accordion](https://casulo.dev/components/accordion): Headings that open one at a time. [Code](components/casulo/accordion/accordion.tsx)
- [Dialog](https://casulo.dev/components/dialog): A window over the page that waits for an answer. [Code](components/casulo/dialog/dialog.tsx)
- [Drawer](https://casulo.dev/components/drawer): A panel that comes in from the side. [Code](components/casulo/drawer/drawer.tsx)
- [Bottom sheet](https://casulo.dev/components/bottom-sheet): A panel that rises from the bottom and can be dragged. [Code](components/casulo/bottom-sheet/bottom-sheet.tsx)
- [Popover](https://casulo.dev/components/popover): A small box tied to the button that opened it. [Code](components/casulo/popover/popover.tsx)
- [Tooltip](https://casulo.dev/components/tooltip): A short label on hover or focus. [Code](components/casulo/tooltip/tooltip.tsx)
- [Hover card](https://casulo.dev/components/hover-card): A quick look at what a link leads to. [Code](components/casulo/hover-card/hover-card.tsx)
- [Tabs](https://casulo.dev/components/tabs): Headings in a row, one panel at a time. [Code](components/casulo/tabs/tabs.tsx)
- [Breadcrumb](https://casulo.dev/components/breadcrumb): The path from the home page to here. [Code](components/casulo/breadcrumb/breadcrumb.tsx)
- [Pagination](https://casulo.dev/components/pagination): Page numbers with previous and next. [Code](components/casulo/pagination/pagination.tsx)
- [Stepper](https://casulo.dev/components/stepper): Named steps with the current one marked. [Code](components/casulo/stepper/stepper.tsx)
- [Command palette](https://casulo.dev/components/command-palette): Type a few letters and run any action. [Code](components/casulo/command-palette/command-palette.tsx)
- [Tree view](https://casulo.dev/components/tree-view): Folders that open to show what is inside. [Code](components/casulo/tree-view/tree-view.tsx)
- [Expandable card](https://casulo.dev/components/expandable-card): A card that grows to show the rest. [Code](components/casulo/expandable-card/expandable-card.tsx)
- [Resizable panels](https://casulo.dev/components/resizable-panels): Panels with a line people can drag. [Code](components/casulo/resizable-panels/resizable-panels.tsx)
- [Scroll area](https://casulo.dev/components/scroll-area): A scrolling space with soft edges and a thin bar. [Code](components/casulo/scroll-area/scroll-area.tsx)

### Feedback

- [Alert](https://casulo.dev/components/alert): A notice that stays until the problem is solved. [Code](components/casulo/alert/alert.tsx)
- [Toast stack](https://casulo.dev/components/toast-stack): Brief messages that pile up in a corner. [Code](components/casulo/toast-stack/toast-stack.tsx)
- [Progress](https://casulo.dev/components/progress): A bar that fills as work gets done. [Code](components/casulo/progress/progress.tsx)
- [Skeleton](https://casulo.dev/components/skeleton): Grey shapes that hold the place of content. [Code](components/casulo/skeleton/skeleton.tsx)
- [Badge](https://casulo.dev/components/badge): A coloured word for a state. [Code](components/casulo/badge/badge.tsx)
- [Status dot](https://casulo.dev/components/status-dot): A dot whose shape and colour show who is there. [Code](components/casulo/status-dot/status-dot.tsx)
- [Usage meter](https://casulo.dev/components/usage-meter): One bar split into what takes up the space. [Code](components/casulo/usage-meter/usage-meter.tsx)
- [Onboarding checklist](https://casulo.dev/components/onboarding-checklist): First tasks with a ring that fills up. [Code](components/casulo/onboarding-checklist/onboarding-checklist.tsx)
- [Countdown](https://casulo.dev/components/countdown): Days, hours, minutes and seconds left. [Code](components/casulo/countdown/countdown.tsx)
- [Empty state](https://casulo.dev/components/empty-state): What to show before there is anything to show. [Code](components/casulo/empty-state/empty-state.tsx)
- [Toast](https://casulo.dev/components/toast): A short message that leaves by itself. [Code](components/casulo/toast/toast.tsx)
- [Announcement bar](https://casulo.dev/components/announcement-bar): A strip of news across the top. [Code](components/casulo/announcement-bar/announcement-bar.tsx)
- [Cookie consent](https://casulo.dev/components/cookie-consent): Asks about cookies and remembers the answer. [Code](components/casulo/cookie-consent/cookie-consent.tsx)
- [Notification center](https://casulo.dev/components/notification-center): A bell with a list of what happened. [Code](components/casulo/notification-center/notification-center.tsx)

### Data and charts

- [Avatar](https://casulo.dev/components/avatar): A picture or initials in a circle. [Code](components/casulo/avatar/avatar.tsx)
- [Avatar group](https://casulo.dev/components/avatar-group): Faces that overlap, with a count for the rest. [Code](components/casulo/avatar-group/avatar-group.tsx)
- [Metric card](https://casulo.dev/components/metric-card): A figure, its change and what it is compared with. [Code](components/casulo/metric-card/metric-card.tsx)
- [Sortable data table](https://casulo.dev/components/sortable-data-table): Rows you can order by any column. [Code](components/casulo/sortable-data-table/sortable-data-table.tsx)
- [Reorderable list](https://casulo.dev/components/reorderable-list): Items you put in order by dragging or with the arrows. [Code](components/casulo/reorderable-list/reorderable-list.tsx)
- [Card stack](https://casulo.dev/components/card-stack): A pile of cards to keep or pass on. [Code](components/casulo/card-stack/card-stack.tsx)
- [Timeline](https://casulo.dev/components/timeline): Events grouped by day, the latest at the top. [Code](components/casulo/timeline/timeline.tsx)
- [JSON viewer](https://casulo.dev/components/json-viewer): Data you can fold, search and copy from. [Code](components/casulo/json-viewer/json-viewer.tsx)
- [Bar chart](https://casulo.dev/components/bar-chart): Columns with an average line and a reading on hover. [Code](components/casulo/bar-chart/bar-chart.tsx)
- [Line chart](https://casulo.dev/components/line-chart): Lines with a legend you can switch on and off. [Code](components/casulo/line-chart/line-chart.tsx)
- [Donut chart](https://casulo.dev/components/donut-chart): A ring of shares with the total in the middle. [Code](components/casulo/donut-chart/donut-chart.tsx)
- [Gauge](https://casulo.dev/components/gauge): An arc that shows how full something is. [Code](components/casulo/gauge/gauge.tsx)
- [Sparkline](https://casulo.dev/components/sparkline): A tiny line next to its number. [Code](components/casulo/sparkline/sparkline.tsx)
- [Activity heatmap](https://casulo.dev/components/activity-heatmap): A grid of days, darker where more happened. [Code](components/casulo/activity-heatmap/activity-heatmap.tsx)
- [Treemap](https://casulo.dev/components/treemap): Boxes sized by value that open into smaller ones. [Code](components/casulo/treemap/treemap.tsx)
- [Waffle chart](https://casulo.dev/components/waffle-chart): A hundred squares, one for each percent. [Code](components/casulo/waffle-chart/waffle-chart.tsx)
- [Slope chart](https://casulo.dev/components/slope-chart): Two dates joined by a line for each group. [Code](components/casulo/slope-chart/slope-chart.tsx)
- [Card](https://casulo.dev/components/card): A title, some text and an action in a frame. [Code](components/casulo/card/card.tsx)
- [Filter toolbar](https://casulo.dev/components/filter-toolbar): Active filters in a row, with a menu to add more. [Code](components/casulo/filter-toolbar/filter-toolbar.tsx)
- [Tree table](https://casulo.dev/components/tree-table): A table whose rows open to show more rows. [Code](components/casulo/tree-table/tree-table.tsx)
- [Chat thread](https://casulo.dev/components/chat-thread): Messages, replies and a box to write in. [Code](components/casulo/chat-thread/chat-thread.tsx)
- [Image compare](https://casulo.dev/components/image-compare): Two pictures with a divider to slide. [Code](components/casulo/image-compare/image-compare.tsx)
- [Carousel](https://casulo.dev/components/carousel): Slides that move by swipe, arrow or dot. [Code](components/casulo/carousel/carousel.tsx)
- [Streamgraph](https://casulo.dev/components/streamgraph): Coloured bands that widen and narrow over time. [Code](components/casulo/streamgraph/streamgraph.tsx)
- [Brush chart](https://casulo.dev/components/brush-chart): A line with a smaller one below to pick a period. [Code](components/casulo/brush-chart/brush-chart.tsx)
- [Ridgeline](https://casulo.dev/components/ridgeline): Curves in rows that show where values gather. [Code](components/casulo/ridgeline/ridgeline.tsx)

### Text

- [Kbd](https://casulo.dev/components/kbd): Key caps for writing a shortcut. [Code](components/casulo/kbd/kbd.tsx)
- [Expandable text](https://casulo.dev/components/expandable-text): A few lines first, the rest on request. [Code](components/casulo/expandable-text/expandable-text.tsx)
- [Animated counter](https://casulo.dev/components/animated-counter): Digits that roll to the new total. [Code](components/casulo/animated-counter/animated-counter.tsx)
- [Slot text](https://casulo.dev/components/slot-text): Letters that spin into the next word. [Code](components/casulo/slot-text/slot-text.tsx)
- [Text morph](https://casulo.dev/components/text-morph): Letters that slide into their new places. [Code](components/casulo/text-morph/text-morph.tsx)
- [Text shimmer](https://casulo.dev/components/text-shimmer): Words with a light passing over them. [Code](components/casulo/text-shimmer/text-shimmer.tsx)
- [Wave text](https://casulo.dev/components/wave-text): Letters that ripple when you pass over them. [Code](components/casulo/wave-text/wave-text.tsx)
- [Code block](https://casulo.dev/components/code-block): Coloured code with its file name and a copy button. [Code](components/casulo/code-block/code-block.tsx)
- [Text reveal](https://casulo.dev/components/text-reveal): A headline that appears word by word. [Code](components/casulo/text-reveal/text-reveal.tsx)
- [In-view title](https://casulo.dev/components/in-view-title): A title that comes in when it reaches the screen. [Code](components/casulo/in-view-title/in-view-title.tsx)

### Blocks

- [Sign up form](https://casulo.dev/components/signup-form): Name, email, password and a provider button. [Code](components/casulo/blocks/signup-form/signup-form.tsx)
- [Centered login](https://casulo.dev/components/login-centered): A sign-in card with a passkey and an email code. [Code](components/casulo/blocks/login-centered/login-centered.tsx)
- [Plan comparison](https://casulo.dev/components/plan-comparison): Plans side by side, with every feature listed. [Code](components/casulo/blocks/plan-comparison/plan-comparison.tsx)
- [Comparison table](https://casulo.dev/components/comparison-table): Your product next to the alternatives. [Code](components/casulo/blocks/comparison-table/comparison-table.tsx)
- [Page header](https://casulo.dev/components/page-header): Title, people, progress and actions of a page. [Code](components/casulo/blocks/page-header/page-header.tsx)
- [Empty states](https://casulo.dev/components/empty-states): Four empty screens with drawings that move. [Code](components/casulo/blocks/empty-states/empty-states.tsx)
- [Stats band](https://casulo.dev/components/stats-band): Large numbers with a small chart as proof. [Code](components/casulo/blocks/stats-band/stats-band.tsx)
- [CTA section](https://casulo.dev/components/cta-section): One sentence and one button to close a page. [Code](components/casulo/blocks/cta-section/cta-section.tsx)
- [FAQ section](https://casulo.dev/components/faq-section): Questions people can search and open. [Code](components/casulo/blocks/faq-section/faq-section.tsx)
- [Contact section](https://casulo.dev/components/contact-section): A form, support channels and office hours. [Code](components/casulo/blocks/contact-section/contact-section.tsx)
- [Site footer](https://casulo.dev/components/site-footer): Columns of links, a newsletter and the small print. [Code](components/casulo/blocks/site-footer/site-footer.tsx)

## Found a problem or miss something?

Open an issue. Say which component and browser you use, and what you expected to happen.

This repository is written by the build of the site, so changes to the files here are overwritten. An issue is the best way to get something fixed.

## License

MIT. The HTML components, the MCP server and the skill are by Casulo. The React components started as the free part of an open-source library by Elia Kuratli, and we changed them. Both notices are in [LICENSE](LICENSE).
