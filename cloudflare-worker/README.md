# Online Admin API (Cloudflare Worker)

This Worker lets the portfolio's existing Admin Panel publish `content.js` and uploaded game and certification media directly to the configured GitHub repository. GitHub Pages then deploys the committed changes. The GitHub token and admin password stay in Cloudflare Worker secrets and are never shipped to the browser.

## One-time deployment

1. Create a Cloudflare account and install Wrangler: `npm install -g wrangler`.
2. From this folder, run `wrangler login`.
3. Create a fine-grained GitHub token for `pothan517/pothan-game-developer-portfolio` with **Contents: Read and write** only. Do not put it in this repository.
4. Set Worker secrets:

   ```sh
   wrangler secret put ADMIN_PASSWORD
   wrangler secret put ADMIN_SECRET
   wrangler secret put GITHUB_TOKEN
   ```

   Use a unique, long admin password and a separate random secret (at least 32 random characters) for `ADMIN_SECRET`.

5. Check `wrangler.toml`: owner, repository, branch and `SITE_ORIGIN` must match the published portfolio. `SITE_ORIGIN` is the origin only, without a path.
6. Deploy: `wrangler deploy`.
7. Copy the deployed `https://<worker-name>.<account>.workers.dev` URL into `assets/data/remote-admin-config.js`:

   ```js
   window.PORTFOLIO_ADMIN_API = 'https://<worker-name>.<account>.workers.dev';
   ```

8. Commit and push the portfolio. Open `/admin.html`, log in using `ADMIN_PASSWORD`, edit content and press **Save**. The Worker commits changes to GitHub; GitHub Pages publishes them automatically.

## Security and limits

- The browser never receives the GitHub token.
- Admin sessions are HMAC-signed, expire after two hours and are held in session storage by the browser.
- Requests are restricted by exact origin; failed logins are temporarily throttled per Cloudflare edge instance/IP.
- Only authenticated Admin Panel requests can upload media. The Worker validates PNG/JPEG/WebP/GIF images, MP4/WebM videos, and PDF certificates by file signature. Images and PDFs are limited to 5 MiB; videos to 8 MiB. Uploads are stored under category-specific paths in `assets/uploads/` and are committed to GitHub. The public website exposes published certificate files for viewing, but has no upload or media-management controls.
- The Worker writes only to the configured repository and branch. The GitHub token should have access to this repository only.
- GitHub Pages deployment is asynchronous. A successful save means GitHub accepted the commit; the public site may take a short time to refresh.

## Important deployment note

The ZIP contains the complete Worker source and setup guide, but a live Worker cannot be activated from a ZIP alone. Cloudflare account access, Worker deployment and three private secrets must be configured by the owner. Until `PORTFOLIO_ADMIN_API` is set to the deployed Worker URL, the Admin Panel retains its local-server and download modes.
