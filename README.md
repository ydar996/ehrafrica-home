# ehrafrica-home

The public marketing and search-engine site for **EHR-Africa**, hosted on GitHub
Pages at `https://www.ehrafrica.com`. It is deliberately **detached** from the
application: the app itself lives at `https://app.ehrafrica.com` and is
deployed from the private `EHR-Africa` repo on Netlify.

This split means marketing copy changes ship in seconds (push to `main`,
Pages republishes in under a minute) with zero risk to the app, and
collaborators can be given access to this repo only.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Homepage with JSON-LD structured data |
| `features.html` | Full feature catalogue |
| `pricing.html` | Pricing inquiry page (quotes are tailored, no public tiers) |
| `about.html` | About EHR-Africa and Work Chop Inc. |
| `contact.html` | Contact page |
| `404.html` | Custom not-found page |
| `styles.css` | Shared styles for all pages |
| `sitemap.xml` | Lists every public page. Update on every page add or rename |
| `robots.txt` | Allows all crawlers, points at the sitemap |
| `CNAME` | Custom domain `www.ehrafrica.com`. **Never delete** |
| `favicon.svg`, `favicon.ico`, `images/` | Icons and the social share image |
| `login/`, `register/`, `brochure/`, `pharmacy/`, `pharmacy-user-manual/` | Redirect stubs into the app (see below) |
| `dev-handoff-m4x9.html`, `readme-m4x9.html` | Noindexed handoff docs rendered on the site. Never link them publicly |

## The App Links Contract (must not break)

Every public page must keep a visible path to:

- **Sign In:** `https://app.ehrafrica.com/login.html`
- **Create Account:** `https://app.ehrafrica.com/register.html`
- **Patient Portal:** `https://app.ehrafrica.com/patient-login.html`
- **Brochure:** `https://app.ehrafrica.com/brochure.html`

These are contracts, not decoration. If the app's URLs change, update every
page and every redirect stub.

## Redirect Stubs

Pages inside the app declare canonical URLs on `ehrafrica.com` (for example
`https://ehrafrica.com/login`). The `login/`, `register/`, `brochure/`,
`pharmacy/`, and `pharmacy-user-manual/` folders each contain an `index.html`
that instantly redirects to the matching app page so those URLs never 404.
Each stub carries `<meta name="robots" content="noindex">`.

## SEO Requirements

- Every page needs a **unique** `<title>` and `<meta name="description">`,
  a `<link rel="canonical">`, and Open Graph tags. Never copy-paste them.
- Exactly one `<h1>` per page; use semantic headings after it.
- Update `sitemap.xml` whenever a page is added, renamed, or removed.
- Keep the JSON-LD block on `index.html` and update it when facts change.
- Alt text on all images.

## House Style

- No em dashes or en dashes anywhere in copy, comments, or docs. Use commas,
  colons, or full stops. For numeric ranges write the word "to".
- Professional Title Case for headings, buttons, card titles, and menu items.
- No project timelines (durations, sprint numbers, deadlines) in any document.

## DNS Notes (Namecheap)

The domain `ehrafrica.com` is registered at Namecheap. Required records:

| Type | Host | Value |
|------|------|-------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `ydar996.github.io` |
| CNAME | `app` | `ehr-africa.netlify.app` |

GitHub Pages then serves `www.ehrafrica.com` from this repo and redirects the
apex `ehrafrica.com` to `www`. HTTPS is provisioned automatically by GitHub
once DNS resolves (can take minutes to hours). `app.ehrafrica.com` is a domain
alias on the Netlify `ehr-africa` production site.

**Cutover note:** `@` and `www` previously pointed at the Netlify production
site; those records are replaced by the ones above. The app's own service
worker files are tombstoned in this repo (`service-worker.js`,
`sw-cache-buster.js`) so returning browsers unregister them, and `404.html`
forwards any `*.html` path to `app.ehrafrica.com` so old app links keep
working.

## Local Preview

Open `index.html` directly in a browser, or run:

```powershell
python -m http.server 5500
# then open http://localhost:5500
```

## Deploying Changes

There is no build step. Edit files, commit, push to `main`. GitHub Pages
republishes automatically, typically in under a minute.
