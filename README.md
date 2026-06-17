# Quote ++

A lightweight, browser-based quoting calculator for web design and development agencies. Build structured project quotes by defining pages, sections, and element counts — then copy the summary to your clipboard with one click.

## Features

- **Multi-page quote builder** — add as many pages (Homepage, Inner page, Popup, Free) as a project needs
- **Section-based pricing** — each page is broken into named sections with a MicroTX (element) count
- **Real-time totals** — prices update instantly as you adjust sections and element counts
- **Keyboard shortcuts** — `Enter` to add a section, `+`/`-` to adjust the last section's MicroTX count
- **Copy to clipboard** — generate a formatted quote summary and copy it in one click
- **Reference legend** — right-side panel maps HTML elements (titles, lists, forms, nav, etc.) to their MicroTX cost, with visual examples via lightbox

## Getting Started

No build step or server required — this is a static HTML app.

**Option 1 — open directly:**
```
open index.html
```

**Option 2 — local dev server:**
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## How It Works

1. The app starts with a default **Homepage** entry.
2. Add sections to the page and set a **name** and **MicroTX count** for each.
3. Pick the **page type** (Home, Inner, Popup, Free) — this determines the pricing table used.
4. Add more pages with the **+ Add page** button.
5. Click **Summary** to see the full quote breakdown, then copy it to your clipboard.

### MicroTX Reference

| Element | MicroTX |
|---------|---------|
| Title (h1–h6) | 1 |
| Paragraph | 1 |
| List | 1 |
| Form | 1 |
| Button | 1 |
| Navigation | 1 |

A *section* is a distinct visual block on a page (hero, features, testimonials, etc.). Count the interactive/content elements inside it to get the MicroTX total for that section.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styles | CSS3, Bootstrap 3.3.7 |
| Logic | JavaScript (ES5), jQuery 1.x / 3.x |
| Bundler | Webpack (pre-built bundle included) |
| Modals | Magnific Popup |
| Clipboard | Clipboard.js |

## Deployment

Because the project is entirely static, it can be hosted anywhere:

- **GitHub Pages** — push to a `gh-pages` branch or enable Pages on `main`
- **Netlify / Vercel** — drag and drop the folder
- **Traditional hosting** — upload via FTP/SFTP

## Project Structure

```
quoter/
├── index.html          # Single-page app entry point
├── assets/
│   ├── css/
│   │   └── bundle.css  # Compiled application styles
│   ├── js/
│   │   └── bundle.js   # Webpack-bundled application logic
│   ├── images/         # Icons and reference images
│   └── vendor/         # Third-party libraries (Bootstrap, jQuery, etc.)
└── ajax/               # Reserved for future server-side integration
```

## License

Vendor libraries are MIT-licensed. Application source is copyright 2Create.
