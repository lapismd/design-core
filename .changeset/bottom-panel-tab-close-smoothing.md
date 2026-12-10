---
"@lapismd/design-core": minor
---

Bottom Panel tabs gain a circular close button that appears on hover or focus and closes through the same path as the context menu (Close, or Close group for panel groups); the focused tab also closes with Delete. The active tab's indicator now sits on the tab strip's bottom divider, hover no longer paints over the divider, and the first tab starts at the panel's left edge. The global stylesheet now renders text with grayscale font smoothing (`-webkit-font-smoothing: antialiased`, `-moz-osx-font-smoothing: grayscale`), so chrome and canvas-drawn text match native macOS stroke weight.
