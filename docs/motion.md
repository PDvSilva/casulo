# Motion

How things move in the React components, and how to keep your own animations in step.

## Three springs do most of the work

- `snappy`: buttons, switches and thumbs, 160 ms.
- `smooth`: panels and changes of height, 240 ms.
- `roll`: digits and counters, 600 ms.

## Rules we follow

- Movement answers something people did, or shows that something changed.
- Things leave faster than they arrive.
- Controls settle in less than a fifth of a second.
- Nothing bounces past its place, except where a component says so.

## Durations

For changes that are not springs, such as a fade:

| Name | Time | Use it for |
| --- | --- | --- |
| instant | 80 ms | A press, a colour change |
| exit | 120 ms | Things that leave |
| fast | 140 ms | Icons and short labels |
| standard | 180 ms | Menus and messages |
| considered | 280 ms | Panels and large areas |

## Use the same values

example.tsx

```
import { motion } from "motion/react";
import { motionTokensV2 as tokens } from "@/components/casulo/lib/motion-tokens";

export function Panel({ open }: { open: boolean }) {
  return <motion.div animate={{ height: open ? "auto" : 0 }} transition={tokens.spring.smooth} />;
}
```

## Less motion

When people ask their device for less motion, the components change state without travelling. Wrap your app once so your own animations do the same:

layout.tsx

```
import { MotionConfig } from "motion/react";

<MotionConfig reducedMotion="user">{children}</MotionConfig>
```
