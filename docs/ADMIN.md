# Admin panel

All content lives in `assets/data/content.js`. The pages read that file to render the projects, games, timeline, tech stack, counters and contact channels (`assets/js/content.js`). Its `text` field overrides any string from the dictionaries in `assets/js/i18n/`.

## Server mode (recommended)

1. Run `npm run admin` (Node.js 18+, no dependencies to install).
2. Open `http://localhost:4173/admin.html`.
3. The password is in `admin.config.json`, created on the first run. Change it if you like (at least 6 characters).
4. Edit → **Preview** to see the draft on the site → **Save**. Saving writes `assets/data/content.js` and keeps the previous version in `assets/data/backups/` (the 30 newest are kept).

## File mode

If `admin.html` is opened without the server (double-click, or from a static host), it runs in **file mode**: **Save** downloads a new `content.js`; put it in place of `assets/data/content.js`.

## When you publish

- Never upload `admin.config.json` or `assets/data/backups/` (both are git-ignored).
- `admin-server.js` only listens on `127.0.0.1`. On a static host the panel can only run in file mode and cannot write to the site. You can also delete `admin.html` from your deployed copy.
