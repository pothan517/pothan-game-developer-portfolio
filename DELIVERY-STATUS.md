# Portfolio delivery status

## Included in this build
- Original INVENTORY template and its existing page structure/animations retained.
- PC-first, mobile-secondary Unity developer positioning and existing Project 1 content.
- Admin-managed Certifications data with title, issuer, completion date, description, credential ID, verification URL, media, publish toggle, ordering, and deletion.
- Public credentials section is integrated into the About page; only entries marked published are rendered.
- Admin-only online certificate image/PDF uploads through the authenticated Cloudflare Worker.
- Existing game media uploads use the same authenticated online Worker.
- Worker validates file signatures and writes media to category-specific paths in the configured GitHub repository.

## Owner deployment still required
The ZIP cannot deploy services into the owner's Cloudflare account. Configure Worker secrets (`ADMIN_PASSWORD`, `ADMIN_SECRET`, `GITHUB_TOKEN`), verify Worker vars and `SITE_ORIGIN`, deploy the Worker, set `assets/data/remote-admin-config.js`, then commit/push the site. Until that is done, online media upload and online publishing are not active.

## Verification boundary
Local syntax, static resource, and ZIP integrity checks can be performed on this package. A live end-to-end Worker-to-GitHub-to-GitHub-Pages test requires the owner's Cloudflare credentials and deployed Worker URL and is not claimed as completed.

## Certificate data integrity
The initial `certifications` array is empty intentionally. Add only credentials actually earned, with accurate issuer/date and a genuine verification URL. Planned courses are not represented as completed certificates.

## About-page credentials integration (31 Dec 2026)
- Removed the separate Certifications destination from the public inventory menu.
- Integrated the Certifications & Learning section into `about.html`, keeping the five primary destinations: Home, About, Games, Projects and Contact.
- Published certificate records render in About with image/PDF media, issuer, date, description, credential ID and verification link.
- Kept certificate creation, editing, publishing, ordering and admin-only online media upload in the authenticated Admin Panel.
- Certificate uploads under `assets/uploads/certifications/` are accepted by the public media renderer.
- Local syntax and static resource checks are required before delivery; live Cloudflare publishing remains owner-deployment dependent.
