# Mac settings: one page, two columns

- Scope: `device === "mac"` and window wider than 700px; iPhone/iPad unchanged.
- `options.js`: wrap each section in `.block` with an `h2`; flat mode shows all blocks; nav clicks scroll to a block; IntersectionObserver highlights the visible section; default view is all settings, Home/Support stay separate pages; search keeps the existing results view.
- `options.css`: `html.flat` widens `#window` to 1280px, `#main` uses `columns: 2 360px`, blocks avoid breaking; headings hidden outside flat mode.
- Verify: lint, JS tests, Mac build; owner checks the look.
