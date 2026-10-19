<div align="center">

# 🎮 INVENTORY — Portfolio Template

**A game-inspired personal portfolio where every page is an inventory slot.**
WebGL pixel background · scroll-driven animations · level-select gallery · built-in admin panel · zero build step.

[**▶ Live demo**](https://nazifw.github.io/inventory-portfolio/) &nbsp;·&nbsp; [Quick start](#-quick-start) &nbsp;·&nbsp; [Customize](#-make-it-yours) &nbsp;·&nbsp; [Deploy](#-deploy)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)
![three.js](https://img.shields.io/badge/three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![No build](https://img.shields.io/badge/build-none-FF4A1C?style=flat-square)
![License: MIT](https://img.shields.io/badge/license-MIT-43E0C2?style=flat-square)

<img src="docs/screenshots/home.png" alt="Home page hero" width="100%">

</div>

---

## ✨ Features

| | |
|---|---|
| 🧩 **Inventory concept** | Five pages = five slots (Starter, Unique, Epic, Legendary, Quest), each with its own accent colour. |
| 🌌 **WebGL background** | A three.js pixel-grid shader that reacts to scroll, cursor and section changes. |
| 🎞️ **Cinematic motion** | GSAP + ScrollTrigger + Lenis smooth scroll: split-text reveals, a hero whose letters fly into inventory slots, card dealing, page transitions. |
| 🕹️ **Games page** | Horizontal "level select" gallery with generative pixel covers, flip-cards with dev notes, a loadout robot and a hidden arcade mini-game. |
| 🌳 **About page** | Character sheet with a pixel portrait, story chapters, timeline "save files", an animated skill tree and a 12-slot tech inventory. |
| 🛠️ **Admin panel** | Edit every project, game, counter, link and text from a UI — no code required. Saves straight to disk with a tiny local Node server. |
| 📦 **Zero build** | Plain HTML/CSS/JS with classic scripts. Works from `file://`, GitHub Pages, Netlify or any static host. |
| ♿ **Accessible by default** | Respects `prefers-reduced-motion`, keyboard navigation, skip link, touch-friendly layouts. |

## 📸 Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-slots.png" alt="Home — slot cards"><br><sub><b>Home</b> — four slot cards dealt on scroll</sub></td>
    <td width="50%"><img src="docs/screenshots/about.png" alt="About — character sheet"><br><sub><b>About</b> — character sheet & stat bars</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/skill-tree.png" alt="About — skill tree"><br><sub><b>About</b> — animated skill tree</sub></td>
    <td><img src="docs/screenshots/games.png" alt="Games — level select"><br><sub><b>Games</b> — level select with HUD</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/game-levels.png" alt="Games — level cards"><br><sub><b>Games</b> — generative level covers</sub></td>
    <td><img src="docs/screenshots/projects.png" alt="Projects"><br><sub><b>Projects</b> — cards rendered from content data</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/contact.png" alt="Contact"><br><sub><b>Contact</b> — save point & quest form</sub></td>
    <td><img src="docs/screenshots/admin.png" alt="Admin panel"><br><sub><b>Admin panel</b> — edit content without code</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/screenshots/mobile.png" alt="Mobile view" width="260"><br><sub>Fully responsive</sub></p>

## 🚀 Quick start

```bash
git clone https://github.com/nazifw/inventory-portfolio.git
cd inventory-portfolio
```

Then either:

- **just open `index.html`** in your browser — no server needed, or
- run **`npm run admin`** (Node.js 18+, nothing to install) and open
  - site → `http://localhost:4173/index.html`
  - admin → `http://localhost:4173/admin.html` (password is generated into `admin.config.json` on first run)

## 🎨 Make it yours

Most content is edited from the **admin panel** (or by hand in `assets/data/content.js`):

| What | Where |
|---|---|
| Name, e-mail, school, contact channels | Admin → *General & contact* |
| Project cards | Admin → *Projects* |
| Game level cards, counters, loadout | Admin → *Games* |
| Timeline, skill levels, tech stack, profile bars | Admin → *About* |
| Marquee words, home counters | Admin → *Home* |
| **Every heading, paragraph and label** | Admin → *All texts* (overrides the dictionaries in `assets/js/i18n/`) |

A few things live in the markup and are worth a quick search-and-replace for `Player Name` / `PLAYER`:

- **Hero letters** — `index.html`: the `<h1 class="h-hero__name">` and the 10 `.h-islot__letter` slots (the hero is designed for a 10-letter name split over two lines; pad or shorten as you like).
- **Brand mark** — the `PN` initials in the header of each page.
- **Colours & fonts** — `assets/css/tokens.css` (all design tokens in one place).
- **Pixel portrait** — the 16×16 sprite drawn in `assets/js/pages/about.js`.

> 💡 Search for `Player Name`, `you@example.com` and `Your City` to find every placeholder.

## 📁 Project structure

```
├── index.html · about.html · games.html · projects.html · contact.html
├── admin.html              # content editor (file mode or server mode)
├── admin-server.js         # tiny dependency-free local server for the admin panel
├── assets/
│   ├── css/                # tokens.css (design system) · base.css · pages/*.css
│   ├── data/content.js     # ← all editable content
│   ├── js/
│   │   ├── core.js         # boot, WebGL background, scroll, transitions, cursor, menu
│   │   ├── content.js      # renders content.js into the pages
│   │   ├── i18n/*.js       # default texts per page
│   │   └── pages/*.js      # page-specific scenes & interactions
│   └── vendor/             # GSAP, ScrollTrigger, Lenis, three.js
└── docs/                   # API reference, admin guide, screenshots
```

Developer docs: [`docs/API.md`](docs/API.md) (the `window.SITE` API and every `data-*` attribute) · [`docs/ADMIN.md`](docs/ADMIN.md).

## 🌍 Deploy

It's a static site — upload the folder anywhere.

**GitHub Pages:** fork → *Settings → Pages → Deploy from a branch → `main` / root*. Your site appears at `https://<you>.github.io/inventory-portfolio/`.

> Don't publish `admin.config.json` or `assets/data/backups/` (already in `.gitignore`).

## 🙏 Credits

- [GSAP & ScrollTrigger](https://gsap.com) — animation
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scrolling
- [three.js](https://threejs.org) — WebGL background
- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)

## 📄 License

[MIT](LICENSE) — use it for your own portfolio, remix it, ship it. A ⭐ is always appreciated!
