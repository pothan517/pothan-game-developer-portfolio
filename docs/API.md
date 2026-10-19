# INVENTORY — Core API

Source: `assets/js/core.js`, `assets/css/base.css`. Everything a page script can rely on.

## Lifecycle

- Script order is fixed: vendor libs → `i18n.js` → dictionaries → `data/content.js` → `js/content.js` → `core.js` → page script. `window.SITE` exists synchronously once core.js has executed, so page scripts can call `SITE.onReady(fn)` immediately.
- Boot: flags → `applyI18n(document)` → `is-loading` removed → sprite/cells/cursor/menu/header → WebGL + Lenis → `document.fonts.ready` (2.5s timeout) → `data-split`, then reveals, counters, parallax, scenes, marquees, magnetic, tilt, proximity, next portal → `ScrollTrigger.refresh()` → intro.
- Intro: the preloader (first visit), the enter transition (`html.is-entering`), or nothing. `onReady` callbacks run at about 60% of the preloader exit, about 50% of the enter reveal, or straight after setup. If anything stalls, a failsafe fires ready at 9s.
- Reveals whose triggers are already in view are queued until ready, so they play with the hero rather than under the overlay.

## `window.SITE`

| Member | Signature / value |
|---|---|
| `version, page, pageIndex, pages, isTouch, reducedMotion, lang, locale` | `pages[i] = {key, href, slot, sku, rarity, accent, title}`; `title` is the i18n key, e.g. `nav.games` |
| `isReady` | bool |
| `scroller` | `window` (pass it to ScrollTrigger or leave it out) |
| `lenis` | Lenis instance, or `null` in reduced motion. Prefer `SITE.scrollTo/stop/start` |
| `gsap, ScrollTrigger, THREE` | globals |
| `onReady(fn)` | Queues `fn`; runs on the next tick if already ready |
| `onResize(fn)` → `unsubscribe` | Debounced 200ms, **width changes only** |
| `ticker.add(fn)` / `ticker.remove(fn)` | `fn(timeSeconds, deltaMs)` on `gsap.ticker`; skipped while `document.hidden` |
| `t(key, vars)` | Dictionary value, or the key itself. `{name}` interpolation |
| `applyI18n(root)` | Applies `data-i18n*` inside `root`. Use it for injected markup that has keys but no text |
| `scroll` | `{ y, progress 0..1, velocity −1..1 (smoothed), direction 1\|−1, limit }`, updated every frame |
| `scrollTo(target, opts)` | Number, `'top'`, selector or element. `opts` go to Lenis (`offset`, `duration`, `immediate`, `force`…) |
| `stop()` / `start()` | User scroll lock. Independent of core's own locks (preloader, menu, transition) |
| `refresh()` | Debounced `ScrollTrigger.refresh()` |
| `split(el, type)` | Returns `{ lines, lineWrappers, words, chars, type, revert() }`. **`lines` holds the `.split-line__inner` elements (animate these)**; `lineWrappers` holds the `.split-line` masks. Also stored as `el._split` |
| `scramble(el, opts)` | Returns a tween or `null`. `opts {text, duration=.7, chars, delay, onComplete, force}`. Works on split chars, or on text-only elements; elements with child markup need `force:true` |
| `reveal(elOrSelector, opts)` | Returns a timeline. Plays **immediately** by default; `opts.scroll:true` waits for a ScrollTrigger at `opts.start`. Other opts: `type, delay, stagger, children` |
| `magnetic(el, strength)` / `tilt(el, max)` | Return a destroy function; no-op on touch and in reduced motion |
| `cursor.set(state, text)` / `reset()` / `hide()` / `show()` / `el` | `set` forces a state until `reset()`. States: `default link view drag text hide`, plus `hover` (internal: a link wider than 400px) |
| `bg.setState({page, intensity, cell, lens, accent, reveal}, dur=1)` | `accent`: `'laser'\|'amber'\|'phosphor'\|'cyan'\|'bone'\|'violet'`, a token name `'--c-cyan'`, a hex string, or `[r,g,b]` in 0..1 |
| `bg.reset(dur)` | Back to page defaults: intensity .6, cell 14 (20 on touch/mobile), lens 220 (0 on touch/reduced), page accent |
| `bg.scan({duration:1.2, direction:'down'\|'up'})`, `bg.pulse(strength=1)` | |
| `bg.uniforms`, `bg.enabled`, `bg.render()` | Extra uniforms: `uScrollY` (px), `uScanDir`, `uPulse`, `uDpr`, `uIdle` |
| `transition.go(href, {from:{x,y}, label, replace, raw})`, `transition.isActive` | |
| `menu.open() / close() / toggle() / isOpen` | |
| `toast(text, {type:'ok'\|'warn'\|'critical'\|'info', duration:2600, label})` | Returns `{el, close}` |
| `color('--token')` | Computed token string, e.g. `'#43E0C2'` |
| `copy(text, el)` | Clipboard copy with fallback, plus a toast |
| `barcode(str, width)` | Returns `[{x, w}]` bars, used by the preloader. Handy for page barcodes |
| `utils` | `lerp clamp map smoothstep qs qsa debounce throttle rand hash isInView` (`hash(str)` returns a uint32) |
| `store.get/set(k, v)`, `store.session(k, v)` | Never throw. Strings are stored raw, everything else as JSON. **`v === null` removes the key.** Session data falls back to `window.name` when sessionStorage is unavailable |
| `on/off/emit` | Events below. `on` returns an unsubscribe function |

### Events

`ready` · `resize {width,height}` · `menu:open` · `menu:close` · `transition:start {href, page}` (kill heavy loops here) · `scene {el, active}` · `split (el)` (a `lines` element was re-split after resize; re-query `el._split`) · `konami` (games page: open the mini-game).

## Data attributes

| Attribute | Notes |
|---|---|
| `data-split="chars\|words\|lines\|lines,words\|lines,chars"` | Runs after fonts load. `lines` re-splits when the width changes. Unsplit elements stay `opacity:0` until split or ready. Add `class="split-ignore"` to a child to keep it whole |
| `data-reveal="up\|fade\|lines\|words\|chars\|scan\|scramble\|clip\|scale\|slot"` | Start `top 85%`, plays once. Adds `.is-revealed`. `scan` adds a `.scan-laser` child and sets `position:relative` on static elements; elements under 90px tall sweep left→right |
| `data-reveal-delay`, `data-reveal-stagger`, `data-reveal-start`, `data-reveal-children` | `children` supports `up fade scale slot clip` |
| `data-scramble` (hover, default) / `="reveal"` | Hover listens on the closest `a`/`button`. Text-only elements |
| `data-magnetic[="0.35"]`, `[data-magnetic-inner]` | Inner moves 1.6× in total |
| `data-cursor`, `data-cursor-text` | Inputs and textareas get `text` automatically |
| `data-speed`, `data-speed-x` | Written to the CSS **`translate`** property, not `transform`, so they combine with GSAP transforms and reveals |
| `data-tilt[="8"]` | Sets `--mx --my` (%) and `--tilt-active` (0/1). Add `<span class="foil"></span>` inside for the holo layer; `--foil` sets its tint |
| `data-proximity` | Requires `data-split` with chars (core splits chars if missing). Far 300/100 → near 800/75. Override with `data-proximity-from="w,wd"` / `data-proximity-to="w,wd"`. Writes `--w` / `--wd` on each `.split-char` |
| `data-counter` + `-decimals -prefix -suffix -scrub` | Non-numeric values (`∞`) decode instead of counting |
| `data-marquee="60"`, `data-marquee-reverse`, `data-marquee-skew="0"` | The first child is moved into a `.marquee__track` and cloned. Velocity skew of up to 4deg. Static and wrapped in reduced motion |
| `data-progress`, `data-time`, `data-copy`, `data-scroll-to`, `data-scan`, `data-next`, `data-transition="false"` | progress bar, live clock, copy-to-clipboard, smooth scroll, scan line, next-page portal, opt out of the page transition |
| `data-scene` + `-intensity -cell -lens -page -accent` | Active while the section spans the viewport centre (`top center` → `bottom center`) |
| `data-i18n`, `data-i18n-html` (tags limited to `em strong br span a i b sup sub`), `data-i18n-attr="attr:key; …"`, `data-i18n-force` | `<title data-i18n>` also sets `document.title` |

Links: clicks on relative `*.html` links are intercepted unless they use a modifier key, `target`, `download`, `data-transition="false"`, or point at an external, `mailto:` or `#hash` URL. A link to the current page scrolls to its hash or to the top.

## Classes and CSS variables

- On `<html>`: `js`, `is-touch`, `is-reduced`, `is-first-visit`, `is-entering`, `is-loading`, `is-ready`, `is-transitioning`, `is-menu-open`, `is-scrolling-down`, `no-webgl`, `has-webgl`, `has-cursor` (custom cursor active, system cursor hidden), `is-locked` (native scroll lock), `is-grid` (G key), `reveal-off` (failsafe), `lang-en`, plus Lenis's `lenis`/`lenis-stopped`.
- On elements: `.is-split`, `.is-revealed`, `.menu__slot.is-current` (+ `.menu__here`), `.next-slot.is-armed`, `--next-p` (0..1), `.cursor.is-<state>`, `.transition[--t-accent]`.
- Utilities in base.css: `.t-mega … .t-nano .t-mono .t-serif .t-dim .t-mute .t-accent .t-outline .t-num`, `.label`, `.container`, `.grid`, `.section`, `.bevel`, `.ticks` (corner + marks; `--tick` sets the colour), `.chip` (`--chip-color`), `.dot` (`--dot-color`), `.foil`, `.btn` / `.btn--solid`, `.link`, `.sr-only`, `.is-paper` (sets the background and text colour).
- Icons: core injects `<symbol>`s into `svg.sprite` (`i-arrow i-arrow-ur i-plus i-close i-copy i-check i-barcode i-box i-alert i-gamepad i-github i-linkedin i-itch i-mail i-globe`). Use `<svg class="icon"><use href="#i-arrow"/></svg>`.
- Extra common i18n keys: `cursor.copy`, `toast.copyFail`, `toast.label.ok/info/warn/critical`, `preloader.ok`, `common.notFound`.
