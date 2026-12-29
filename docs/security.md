# Security model

## Threat model

- **Score tampering** — A student could modify the SCORM data their browser
  submits. The backend recomputes `pointsEarned` from the raw `scormData`
  before any Classroom write, so the worst a tampered client can do is push
  a higher *raw* SCORM value that *the worker* then accepts (e.g. fake
  `cmi.score.raw=100`). We accept this trade-off — defending against it would
  require a closed SCORM runtime and is incompatible with eXeLearning content.
  Teachers can review raw SCORM data and override scores in the review iframe.
- **Token exfiltration** — Refresh tokens never leave the worker. Access
  tokens live in memory in the browser and are passed via `Authorization`
  header — never `localStorage`.
- **Cross-origin attachment injection** — The Classroom add-on iframes only
  load URLs whose prefix matches what we register in the Marketplace SDK.
- **Activity scripts** run in a sandboxed iframe with an opaque origin.
  The shared reader keeps temporary course storage separate from the add-on.
  The [SCORM adapter](scorm-runtime.md) accepts supported calls from the active
  course frame. Author scripts can still make external network requests.

## Refresh token handling

- Stored encrypted with AES-GCM (256-bit) using `TOKEN_VAULT_KEY`.
- Generated key entropy: 32 bytes from a CSPRNG (`openssl rand -base64 32`).
- IV is fresh per encryption (12 bytes), prepended to the ciphertext.
- The worker never returns refresh tokens to the frontend (no API surface
  exposes them; the only writer is `/api/auth/exchange`).
- Rotation: replace the secret and re-encrypt rows during a maintenance
  window. The vault module is a thin wrapper, so rotation is a script away.

## Access token handling

- Frontend obtains access tokens via Google Identity Services in memory only.
- Tokens are not stored to `localStorage`/`sessionStorage`.
- Backend validates incoming Bearer tokens via Google's `userinfo` endpoint
  and binds the resulting `sub` to the request user.
- Tokens have ~1 hour TTL; on expiry, the frontend re-prompts (silently if
  scopes already granted, or interactively if revoked).

## CORS

The worker accepts only origins listed in `ALLOWED_FRONTEND_ORIGINS`
(comma-separated). Default config:

```
http://localhost:5173,https://exelearning.github.io
```

Add custom domains as needed; never use `*` for CORS in production.

## CSP

`apps/web/index.html` sets a Content-Security-Policy that restricts:

- `default-src` to `self` plus Google's identity / API hosts;
- `frame-src` to Google's docs/drive/accounts hosts, the `data:` address the
  shared reader loads the course from, and the players the external media
  host mounts on the page (YouTube's no-cookie player, Vimeo, Dailymotion
  and Mediateca);
- `media-src` to `self` + `blob:`, and `font-src` to `self`, `blob:` and
  `data:` (for the audio, video and fonts a course package carries);
- `script-src` to `self` plus GIS + the Picker, and to `blob:` and
  `'unsafe-eval'` for the course (see below);
- `connect-src` to `self`, the Google and Worker APIs, and `blob:` for the
  files a course reads from its own package;
- `worker-src` to `self` + `blob:` (for the elpx-runtime SW + content blobs).

Inline `<script>` tags inside the .elpx are isolated by the iframe sandbox.
The reader loads the course from a `data:` address, so the browser applies
this same policy inside the course frame. The package's own scripts, audio,
video and fonts reach the course as `blob:` addresses and load, and its export
scripts may evaluate code (a callback after loading a library, a formula in
an activity). Nothing else is opened to the course: a script, image, audio,
video or font from a site this policy does not name is refused.

## Data retention

- `users` rows persist until the teacher revokes the app via Google
  Account → Permissions or via the `/api/auth/revoke` endpoint (TBD).
- `attempts` rows persist until the attachment is deleted (cascade).
- `attachments` rows are kept for the life of the Classroom item.

A future `DELETE /api/users/me` endpoint should remove all rows owned by the
caller and revoke their refresh token. Track that as a privacy follow-up.

## Audit logging

Each attempt stores its full SCORM event log (capped at 5000 events) and the
raw CMI bag. Teachers can inspect both from the review iframe; admins can
query D1 directly with `wrangler d1 execute`.

## Reporting vulnerabilities

Open a private security advisory at
<https://github.com/exelearning/gclassroom-exelearning/security/advisories>
or email `security@exelearning.net`. Do not file issues for vulnerabilities
in the public tracker.
