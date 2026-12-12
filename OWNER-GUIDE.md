# Owner Guide: ehrafrica.com Marketing Site

Plain-language guide for looking after the public website. You do not need to
be a developer to do routine edits.

## What Lives Where

| Thing | Where It Is |
|-------|-------------|
| The website files | This GitHub repo: `github.com/ydar996/ehrafrica-home` |
| The live site | `https://www.ehrafrica.com` (published by GitHub Pages) |
| The application | `https://ehr-africa.netlify.app` (separate system, separate repo) |
| The domain | Namecheap account, domain `ehrafrica.com` |

Editing a file in this repo and pushing to `main` updates the live website
within about a minute. Nothing here can break the application; they are
separate systems.

## Routine Tasks

### Edit Text on a Page

1. Open the repo on github.com and click the file (for example `index.html`).
2. Click the pencil icon, change the text between the tags, and commit.
3. Wait a minute, then hard-refresh the live page to check.

### Add a New Page

1. Copy an existing page (for example `about.html`) to a new file.
2. Change the `<title>`, `<meta name="description">`, canonical link, and the
   `<h1>` so they are unique to the new page.
3. Add the page to `sitemap.xml` and to the nav and footer on every page.
4. Commit and push.

### Give Someone Else Access

Repo Settings, Collaborators, Add people. They only ever see this website
repo, never the application code or servers.

## Things That Must Not Break

- **`CNAME` file.** Deleting it disconnects the domain. Never remove it.
- **Sign In and Create Account links.** Every page links into the app. If the
  app's address changes, every page and every redirect stub must be updated.
- **`sitemap.xml`.** Update it whenever a page is added, renamed, or removed.
- **The redirect stub folders** (`login/`, `register/`, `brochure/`,
  `pharmacy/`, `pharmacy-user-manual/`). They keep links printed in the app
  and in search results working.
- **The hidden handoff pages** (`dev-handoff-m4x9.html`, `readme-m4x9.html`).
  They must stay unlinked from public pages.
- **Writing style.** No long dashes in text; headings and buttons use Title
  Case; no dates or deadlines written into pages.

## If Something Looks Wrong

- Site not loading: check that the `CNAME` file still exists and that the
  Namecheap records in `README.md` are still in place.
- Changes not showing: wait a minute, then hard-refresh (Ctrl+F5).
- HTTPS warning right after DNS setup: normal; GitHub provisions the
  certificate once DNS resolves and it can take a short while.
