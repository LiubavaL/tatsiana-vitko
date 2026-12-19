---
paths: ['src/**']
---

## Comments

Default to none. Most AI-written comments narrate what the next line does and get deleted in review.

Write one only when the reason can't be read from the code: a browser quirk, an ordering constraint, a footgun that bites if someone "simplifies" it. One line, plain wording.

Never:

- restate the code (`// set open to false`)
- narrate intent or history (`// fixed the bug where…`, `// new approach`)
- link or reference issues (`// see #12345`, GitHub URLs) — that belongs in the commit message
- add JSDoc to internal functions

## Naming

No abbreviations in variables, params or functions:

```ts
// ❌
const idx = items.indexOf(item)
const opts = { ...defaults, ...options }
function handleKeydown(e: KeyboardEvent) {}

// ✅
const index = items.indexOf(item)
const merged = { ...defaults, ...options }
function onKeydown(e: KeyboardEvent) {}
```

Short lambda params are fine: `items.map(v => v.value)`, `(a, b) => a - b`. Established names stay too: `e` for events.
Prefer single words when context makes them unambiguous: `open` over `isMenuOpen` inside Menu component.

## Functions

Function declarations over `const` arrows in modules:

```ts
// ❌
const toggle = () => { … }

// ✅
function toggle () { … }
```

## Abstractions

- No helper for a single call site — inline it
- Grep `src/helpers` before writing a new helper
- No wrapper that only renames or forwards arguments
