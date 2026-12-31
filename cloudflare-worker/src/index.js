const enc = new TextEncoder();
const json = (data, status = 200, origin = '*') => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'Content-Type, X-Admin-Token', 'vary': 'Origin', 'x-content-type-options': 'nosniff' } });
const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
const unb64 = (s) => { let v = s.replace(/-/g, '+').replace(/_/g, '/'); v += '='.repeat((4 - v.length % 4) % 4); return Uint8Array.from(atob(v), c => c.charCodeAt(0)); };
const toBase64 = (bytes) => { let out = ''; for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(out); };
const fromBase64Utf8 = (value) => new TextDecoder().decode(Uint8Array.from(atob(value.replace(/\s/g, '')), c => c.charCodeAt(0)));
const loginAttempts = new Map();
async function sign(payload, secret) { const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); return b64(await crypto.subtle.sign('HMAC', key, enc.encode(payload))); }
async function tokenValid(token, env) { try { const [p, sig] = token.split('.'); if (!p || !sig || await sign(p, env.ADMIN_SECRET) !== sig) return false; const d = JSON.parse(new TextDecoder().decode(unb64(p))); return d.exp > Date.now(); } catch { return false; } }
function authorized(req, env) { return tokenValid(req.headers.get('X-Admin-Token') || '', env); }
const ghHeaders = (env) => ({ authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'content-type': 'application/json' });
async function githubFile(env, path) { const u = `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${path}?ref=${env.GITHUB_BRANCH}`; const r = await fetch(u, { headers: ghHeaders(env) }); if (r.status === 404) return { sha: null }; if (!r.ok) throw new Error(`GitHub read failed (${r.status})`); return r.json(); }
async function commitFile(env, path, bytes, message) { const old = await githubFile(env, path); const body = { message, content: toBase64(bytes), branch: env.GITHUB_BRANCH }; if (old.sha) body.sha = old.sha; const u = `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${path}`; const r = await fetch(u, { method: 'PUT', headers: ghHeaders(env), body: JSON.stringify(body) }); if (!r.ok) { const t = await r.text(); throw new Error(`GitHub publish failed (${r.status}): ${t.slice(0, 300)}`); } return r.json(); }
function validContent(c) { return c && typeof c === 'object' && !Array.isArray(c) && c.profile && Array.isArray(c.projects) && Array.isArray(c.games); }
function mediaValid(bytes, mime) { if (mime === 'image/png') return bytes.length > 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71; if (mime === 'image/jpeg') return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255; if (mime === 'image/webp') return String.fromCharCode(...bytes.slice(0,4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8,12)) === 'WEBP'; if (mime === 'image/gif') return ['GIF87a','GIF89a'].includes(String.fromCharCode(...bytes.slice(0,6))); if (mime === 'video/mp4') return String.fromCharCode(...bytes.slice(4,8)) === 'ftyp'; if (mime === 'video/webm') return bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3; if (mime === 'application/pdf') return String.fromCharCode(...bytes.slice(0,5)) === '%PDF-'; return false; }
export default { async fetch(req, env) {
  const origin = req.headers.get('Origin') || ''; const allowedOrigin = env.SITE_ORIGIN;
  if (origin !== allowedOrigin && origin !== `${allowedOrigin}/`) return json({ error: 'origin' }, 403, allowedOrigin);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': allowedOrigin, 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'Content-Type, X-Admin-Token', 'access-control-max-age': '86400', vary: 'Origin' } });
  const url = new URL(req.url); const route = url.pathname;
  if (!env.ADMIN_SECRET || !env.GITHUB_TOKEN) return json({ error: 'Worker secrets are not configured' }, 503, allowedOrigin);
  try {
    if (route === '/api/status' && req.method === 'GET') {
      const ok = await authorized(req, env); if (!ok) return json({ server: true, authed: false }, 200, allowedOrigin);
      const file = await githubFile(env, env.CONTENT_PATH); if (!file.content) throw new Error('Content file missing in configured repository');
      const source = fromBase64Utf8(file.content); const match = source.match(/window\.SITE_CONTENT\s*=\s*([\s\S]*);\s*$/); if (!match) throw new Error('Could not parse published content.js');
      return json({ server: true, authed: true, content: JSON.parse(match[1]) }, 200, allowedOrigin);
    }
    if (route === '/api/login' && req.method === 'POST') {
      const ip = req.headers.get('CF-Connecting-IP') || 'unknown'; const now = Date.now(); const attempt = loginAttempts.get(ip) || { count: 0, until: 0 }; if (attempt.until > now) return json({ error: 'locked', retry: Math.ceil((attempt.until-now)/1000) }, 429, allowedOrigin); const body = await req.json(); const a = enc.encode(String(body.password || '')); const b = enc.encode(env.ADMIN_PASSWORD || ''); let diff = a.length ^ b.length; for (let i=0;i<Math.max(a.length,b.length);i++) diff |= (a[i] || 0) ^ (b[i] || 0); if (!env.ADMIN_PASSWORD || diff) { attempt.count++; if (attempt.count >= 5) { attempt.count = 0; attempt.until = now + 5*60*1000; } loginAttempts.set(ip, attempt); return json({ error: 'password' }, 401, allowedOrigin); } loginAttempts.delete(ip);
      const payload = b64(enc.encode(JSON.stringify({ exp: Date.now() + 2 * 60 * 60 * 1000 }))); return json({ token: payload + '.' + await sign(payload, env.ADMIN_SECRET) }, 200, allowedOrigin);
    }
    if (route === '/api/logout' && req.method === 'POST') return json({ ok: true }, 200, allowedOrigin);
    if (!await authorized(req, env)) return json({ error: 'auth' }, 401, allowedOrigin);
    if (route === '/api/save' && req.method === 'POST') {
      const body = await req.json(); if (!validContent(body.content)) return json({ error: 'invalid content' }, 400, allowedOrigin);
      body.content.updated = new Date().toISOString().slice(0,10); const source = '/* INVENTORY — site content. Published by the online Admin Panel. */\nwindow.SITE_CONTENT = ' + JSON.stringify(body.content, null, 2).replace(/<\/script/gi, '<\\/script') + ';\n';
      await commitFile(env, env.CONTENT_PATH, enc.encode(source), 'Update portfolio content via Admin Panel'); return json({ ok: true, updated: body.content.updated }, 200, allowedOrigin);
    }
    if (route === '/api/delete-media' && req.method === 'POST') {
      const body = await req.json(); const path = String(body.path || '');
      if (!path.startsWith('assets/uploads/') || path.includes('..') || path.includes('\\') || path.length > 240) return json({ error: 'invalid media path' }, 400, allowedOrigin);
      const file = await githubFile(env, path); if (!file.sha) return json({ error: 'media file not found' }, 404, allowedOrigin);
      const u = `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${path}`;
      const r = await fetch(u, { method: 'DELETE', headers: ghHeaders(env), body: JSON.stringify({ message: 'Remove portfolio media via authenticated Admin Panel', sha: file.sha, branch: env.GITHUB_BRANCH }) });
      if (!r.ok) throw new Error(`GitHub media deletion failed (${r.status})`);
      return json({ ok: true, path }, 200, allowedOrigin);
    }
    if (route === '/api/upload' && req.method === 'POST') {
      const body = await req.json(); const mime = String(body.mime || '').toLowerCase(); const ext = { 'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/webm':'webm','application/pdf':'pdf' }[mime]; if (!ext || typeof body.data !== 'string') return json({ error: 'unsupported media' }, 400, allowedOrigin);
      const category = String(body.category || 'games').toLowerCase(); if (!['games','certifications','projects','profile'].includes(category)) return json({ error: 'unsupported media category' }, 400, allowedOrigin);
      if (category === 'certifications' && !['image/png','image/jpeg','image/webp','application/pdf'].includes(mime)) return json({ error: 'certificates accept images or PDF only' }, 400, allowedOrigin);
      const item = String(body.itemId || 'portfolio').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,64) || 'portfolio'; const raw = atob(body.data); const max = mime.startsWith('video/') ? 8*1024*1024 : 5*1024*1024; if (!raw.length || raw.length > max) return json({ error: 'file size limit exceeded' }, 413, allowedOrigin); const bytes = Uint8Array.from(raw, c => c.charCodeAt(0)); if (!mediaValid(bytes,mime)) return json({ error: 'invalid media signature' }, 400, allowedOrigin);
      const name = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0,8)}.${ext}`; const path = `assets/uploads/${category}/${item}/${name}`; await commitFile(env,path,bytes,'Add portfolio media via authenticated Admin Panel'); return json({ ok:true, path:path, size:bytes.length },200,allowedOrigin);
    }
    return json({ error: 'not found' }, 404, allowedOrigin);
  } catch (e) { return json({ error: String(e.message || 'server error').slice(0,400) }, 500, allowedOrigin); }
} };
