# Pantrypoints Circle

Hugo site, built and tested with Hugo 0.145.0 extended.

## Run

Styles use Tailwind CSS 4.3.3 (pinned in `package.json`). Needs Node.js.

    npm install        # once
    npm run dev        # preview at http://localhost:1313
    npm run build      # build into public/

Styles are utility classes in `layouts/`; Markdown styling is in `assets/css/main.css`.

## Before publishing

- Set `baseURL` in `hugo.toml` to your domain.
- Replace the placeholder images in `static/pics/` with real photos (same file names).
- Replace the sample story in `content/food-rescues/21-05-24.md`.

## Add a story

Copy a file in `content/feeding/` or `content/food-rescues/` and edit its front matter.
Search covers `title` and `description`.

## Contact form

Posts `name`, `email` and `msg` as a standard form (URL-encoded) to the address in
`params.contactEndpoint`. The browser then shows whatever that address returns.
