# Logo: finish the open items (2026-12-03)

| # | Step | Check |
| --- | --- | --- |
| 1 | Toolbar icon: sizes 32 and up drawn from the full mark (gap around the handle), add 48 and 72 so the iPhone menu is not upscaled from 38 | Look at rendered PNGs; `scripts/test.sh js` manifest test |
| 2 | Icon Composer document `Shared (App)/AppIcon.icon` from the two layers, navy fill | `ictool` renders it; Mac and iPhone builds pass |
| 3 | Competitor side-by-side sheet (six nearest), verdict into the logo guide | Sheet viewed |
| 4 | Update kit README, logo guide, release checklist; commit and push | `git status` clean |
