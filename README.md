# byoshin.com

Static marketing site for **Byoshin** — dial planner, memberships, payments, measurements, seven profession modes.

## Stack

- Plain HTML, CSS, small JS (`i18n.js`, `dial-preview.js`)
- No framework, no build step
- Turkish / English toggle

## Pages

| Path | File |
|------|------|
| `/` | `index.html` |
| `/privacy/` | `privacy/index.html` |

## Local preview

```bash
cd ~/Projects/byoshin-site
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy (GitHub Pages)

1. Push this folder to `main`.
2. Enable Pages from the repo root.
3. `CNAME` is set to `byoshin.com`.

## Screenshots

Web-optimized JPEGs live in `screenshots/` (sourced from store previews). Replace or add files and update `index.html` as needed.

## Contact

Public: `info@byoshin.com` (forward to your mailbox via DNS email routing).
