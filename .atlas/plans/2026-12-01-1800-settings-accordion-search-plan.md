# Settings page: accordion on iPhone, in-place search, section descriptions

- Bug: iPhone search hid the list that holds the search box, so typing stopped after one letter.
- One page for every width: each section is a block with a heading button (icon, name, one-line description).
  - Wide (sidebar): headings are plain titles, sections always open, sidebar scrolls to them.
  - Narrow (iPhone): headings are tappable rows; tapping expands that section inline (accordion), chevron rotates.
- Search (sidebar box on wide, box under the header on narrow): filters in place; rows that miss are hidden, sections with no hits are hidden, matching sections open; a section name match shows the whole section.
- Removed: `#list`, `#results`, the section-page routing; Back stays for the Support page only.
- Header on iPhone: icon, name, tagline and no-tracking line only.
- Background play: set `autopictureinpicture` on the video when Background play is on (experiment for leaving Safari).
- Strings: `gd_<group>` descriptions.
