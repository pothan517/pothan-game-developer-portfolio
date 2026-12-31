# Badisa Pothan Kumar — Unity Game Developer

A game-inspired developer portfolio built on the original **INVENTORY** template. The visual identity, WebGL background, page transitions, GSAP/ScrollTrigger motion, Lenis scrolling and level-select presentation are preserved.

**Development focus:** PC game development is primary. Mobile game development is a secondary capability, including touch controls and responsive gameplay.

## Portfolio content

- **Developer:** Badisa Pothan Kumar
- **Role:** Unity Game Developer
- **Education:** B.Tech Computer Science and Engineering, JNTUA
- **Primary platform:** PC
- **Secondary platform:** Mobile
- **Core interests:** gameplay programming, 3D game development, mechanics and systems, interactive experiences
- **Tools:** Unity 6, C#, Git and GitHub

### Featured project

**Advanced 3D Endless Runner** — a completed and gameplay-tested Unity 6 project featuring three-lane movement, jumping, endless road progression, obstacle and coin spawning, scoring, countdown, pause, game-over and menu flows, audio controls and mobile touch controls.

- Source: https://github.com/pothan517/Advanced-3D-Endless-Runner
- Public itch.io release: add the final public URL when the page is published.

No game screenshots or gameplay video were included in the supplied portfolio ZIP, so none have been fabricated or substituted with template screenshots. Add the actual Project 1 media through Admin → Games → Game media library after the media files are available.

## Run locally

Requires Node.js 18 or newer. No npm dependencies are required.

```sh
npm run admin
```

Open `http://localhost:4173/` for the site and `http://localhost:4173/admin.html` for the local Admin Panel. On first run, the server creates `admin.config.json` with a random password. Keep this file private and out of Git.

The local server binds to `127.0.0.1` only. Its local content saves and backups are not a public online publishing service.

## Online Admin Panel and publishing

The Admin Panel uses an optional Cloudflare Worker backend for secure online content and media management. Once deployed and configured, it can:

- authenticate the owner using a password stored as a Cloudflare secret;
- load the current published content from the configured GitHub repository;
- commit content changes to `assets/data/content.js`;
- upload and delete game media and certification images/PDFs through authenticated admin-only operations, committing them to GitHub;
- manage certification records, verification links, publish status and display order;
- display only published certificates inside the About page credentials section;
- let GitHub Pages deploy the updated files automatically.

The Worker source and exact deployment steps are in [`cloudflare-worker/README.md`](cloudflare-worker/README.md). Set the deployed Worker URL in `assets/data/remote-admin-config.js`. The GitHub token, admin password and signing secret must be configured as Cloudflare Worker secrets. Never commit these secrets.

**Deployment status:** the Worker implementation is included in this repository, but it cannot be live until the owner deploys it to their Cloudflare account and configures its secrets. A ZIP upload alone cannot provision that external service.

## GitHub Pages deployment

Push the portfolio files to the existing repository `pothan517/pothan-game-developer-portfolio`, then enable GitHub Pages under **Settings → Pages → Deploy from a branch → main → /(root)**. If the repository uses a different default branch, select that branch instead.

The online Worker is configured for the repository and `main` branch in `cloudflare-worker/wrangler.toml`. Keep those values aligned with the actual Pages deployment.

## Project structure

```text
├── index.html, about.html, games.html, projects.html, contact.html
├── admin.html
├── admin-server.js                 # Local-only Node admin server
├── assets/data/content.js          # Published portfolio content
├── assets/data/remote-admin-config.js
├── assets/js/                      # Template and page scripts
├── assets/css/                     # Original template styling
├── assets/vendor/                  # GSAP, ScrollTrigger, Lenis, three.js
├── cloudflare-worker/              # Secure online content and media publishing API
└── docs/                           # Admin and API documentation
```

## Security notes

- `admin.config.json` and `assets/data/backups/` are excluded by `.gitignore`.
- Do not publish passwords, GitHub tokens, `.env` files or local backups.
- Use a repository-scoped GitHub token with Contents read/write permission only for the Worker.
- The public website is static. Never put privileged credentials in browser JavaScript.

## Credits

The original INVENTORY template and its bundled libraries retain their respective licenses and credits. See [`LICENSE`](LICENSE).
