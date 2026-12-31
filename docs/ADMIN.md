# Admin panel

The Admin Panel is the only place where portfolio content and media can be managed. Public pages have no upload or edit controls. The online Admin Panel requires the configured Cloudflare Worker and a successful admin login.

## Online mode (required for media management)

1. Deploy the Worker in `cloudflare-worker/` and configure `ADMIN_PASSWORD`, `ADMIN_SECRET`, and a repository-scoped `GITHUB_TOKEN` as Worker secrets.
2. Set the deployed Worker URL in `assets/data/remote-admin-config.js`.
3. Open `/admin.html` on the published site and log in.
4. The panel loads the current published content from GitHub after authentication.
5. Edit content and press **Save** to commit the updated content to GitHub. GitHub Pages then deploys it.

See `cloudflare-worker/README.md` for deployment details. A ZIP cannot deploy the Worker or configure account secrets automatically.

## Certifications

Open **Certifications** in the Admin Panel. Each credential supports:
- title and issuing organization;
- completion date and description;
- credential ID and verification URL;
- certificate image or PDF upload;
- publish/unpublish, ordering, duplication and deletion.

Only entries with **Publish this certificate** enabled appear in the Certifications & Learning section of `about.html`. The initial list is intentionally empty. Add only credentials actually earned; planned courses are not completed certificates.

## Media management and access

- Game covers, screenshots and videos are managed under **Games → Game media library**.
- Certificate images/PDFs are managed inside each **Certifications** entry.
- Upload and delete operations are available only in the authenticated online Admin Panel. File mode and local-only mode cannot upload or delete media.
- The Cloudflare Worker validates file signatures and stores media in `assets/uploads/<category>/<item-id>/` through the GitHub Contents API.
- Supported images: PNG, JPG, WebP, GIF (5 MiB maximum). Supported videos: MP4/WebM (8 MiB maximum). Certificates accept PNG, JPG, WebP or PDF (5 MiB maximum).
- Uploading creates a GitHub commit immediately. The content record is published when you press **Save**. Deleting a media file also commits immediately and should only be done when you are sure it is no longer needed.
- Public visitors can view published media, but cannot upload, replace or delete it.

## Local preview and file mode

`npm run admin` starts the local-only server for content editing and preview. It does not provide online media upload. File mode downloads `content.js` for manual replacement. Use online mode for the complete media-management workflow.

Never commit `admin.config.json`, local backups, passwords, GitHub tokens or `.env` files.
