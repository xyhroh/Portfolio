# Portfolio Bookshelf — Starter

**Three pages:** `index.html` (home: headline, draggable badge, selected
work), `library.html` (the bookshelf of case studies) and `about.html`.
Everything below about shelves, books and `src/main.js` is the library page.

- **Shared look:** fonts, colours, buttons and the theme toggle are in
  `src/base.css`; the floating nav is `src/nav.css`. Change a colour there and
  all three pages follow.
- **Lanyard images:** replace `card-front`, `card-back`, `strap` in
  `src/home/lanyard/` (see the README there).
- **Glass look:** panels, the nav and every button take their material from
  `src/home/glass.css` (`--clear` and `--tint` are the two button glasses).
- **Project screens:** `src/home/fan.js` raises and fans them on scroll. `FAN` is the
  spring (lower `c` = more bounce), `OPEN_AT` is how far in view before they open.
- **About page road:** the stops are the list in `about.html`, oldest first; `data-badge`
  is the title the badge shows from that stop. `src/home/roadmap.js` draws the rest.
- **Floating books:** `src/home/stand.css` and `stand.js`. Each card's light colour is
  its `--glow` in `index.html`; the turning cover uses `covers/<name>-back.webp`.
- **Nav:** `src/nav.css`; the pill that slides on a click is `src/nav.js`.
- **Selected work:** one folder per card in `src/home/projects/`. See the
  README there.
- **Page styles:** each page links one file, `src/pages/<page>.css`, which lists its
  stylesheets in order. Add a new stylesheet there, not in the HTML.
- **Books as text:** `text.md` in a book's folder is what "Read as text" shows. When
  a page image changes, change its words there too.
- **Books:** one folder per book in `src/shelves/Bookshelf 1/`. See the README
  in `Row 1` for folder layout, `book.json` and the cover size.

A shelf with two rows and an index beside it. Point at a book to see its cover,
click it (on the shelf or in the index) to open it. Pages are real hinged 3D
pages, and you add them by dropping image files into a folder, not by editing
code.

## Running it

```bash
npm install
npm run dev
```

Open the local URL it prints (usually http://localhost:5173).

- Click a book, or its name in the index, to open it
- While a book is open: click or drag a page to turn it, or use the arrow
  buttons and arrow keys; scroll to zoom

## Adding real pages (no code editing required)

There's more than one physical bookshelf, arranged in a carousel —
each one comes from its own folder under `src/shelves/`, e.g.
`src/shelves/Bookshelf 1/`, `src/shelves/Bookshelf 2/`. Inside each
shelf folder, projects work just like a single-shelf site would:
every folder under that shelf's `pages/` *is* a book, and becomes its
spine label automatically. Each project folder holds two subfolders:

- `src/shelves/<Shelf Name>/pages/<Your Project>/cover/` — drop one
  image in here for the wraparound cover (see the cover dimensions
  note below).
- `src/shelves/<Shelf Name>/pages/<Your Project>/pages/` — drop page
  images in here, named `1.png`, `2.png`, `3.png`... The number
  controls page order. jpg, jpeg, and webp work too.

Add or rename a project folder and its book appears/updates on that
shelf the next time you run `npm run dev` or refresh the page — no
array to edit, no path to type out. Until a project's `pages/` folder
has images in it, the book still opens — it just shows a placeholder
page reminding you where to drop files.

Adding a whole new bookshelf (a new carousel slot) means creating a
new folder directly under `src/shelves/` (with its own `pages/` and
`papers/` subfolders inside) *and* adding its name to
`knownShelfNames` near the top of `src/main.js` — that second step is
only needed because a brand new, still-empty shelf has no image files
yet for the auto-scan to find it by. A shelf that already has real
content in it doesn't need to be listed there; it's picked up
automatically the same way projects are.

### Grouping pages into sticky tabs

Optionally, group `pages/` into numbered subfolders to get clickable
sticky-note tabs down the fore-edge of the open book, one per
subfolder:

```
src/shelves/Bookshelf 2/pages/Your Project/pages/1 Introduction/1.png, 2.png
src/shelves/Bookshelf 2/pages/Your Project/pages/2 Target Audience/1.png, 2.png
```

The leading number controls tab order; the rest of the folder name
becomes the tab label. Clicking a tab jumps straight to that
section — flipping every page in between as one animated chunk, the
way flipping to a bookmark in a real book grabs a wad of pages at
once rather than leafing through them one at a time. Loose images
left directly in `pages/` (not inside a numbered subfolder) are
treated as untabbed front matter and come before the first tab.

## Editing the row headings

The headings in the index come from `Row 1/info.txt` and `Row 2/info.txt`
(first line).

## How the project is organized

- `index.html` — the page shell, plus the slim reading toolbar
  (title + Prev/Next/Close). Pages themselves render in the 3D scene,
  not in HTML.
- `src/style.css` — page styling and the reading toolbar's look.
- `src/shelves/<Shelf Name>/pages/<slug>/` — one folder per project,
  where you drop that book's page images; `src/shelves/<Shelf
  Name>/papers/<slug>/` is the equivalent for that shelf's drawer.
- `src/main.js` — everything else, commented in twelve sections. The
  ones you'll touch most:
  2. **Bookshelf data** (title/color/description/slug per book, and
  the `knownShelfNames` list) — 3. Shared cabinet geometry — 4.
  Texture helpers — 5. **The bookshelf factory** (boards, books,
  drawer, legs) — 6. **The carousel** (slot layout, floor arrows,
  `navigateCarousel()`) — 7. The open-book reading view — 8.
  Opening/closing a book — 9. Shelf pull-out/push-back — the rest is
  click handling and boilerplate.

## How the pieces fit together

- **Shelf width & rows**: controlled by one constant, `booksPerRow`,
  near the top of section 3. Every bookshelf in the carousel builds
  the same number of rows — sized off whichever shelf has the most
  projects — so they all read as identical furniture. Books fill each
  row starting from the left edge (`leftEdgeX`), not centered.
- **Taller books**: `bookHeight` in the same section.
- **Books without a cover file**: `drawCoverWrap()` draws one from the
  title, blurb and colour.
- **Page auto-loading**: `import.meta.glob(...)` in section 2b scans
  `src/shelves/*/pages/*/pages/**/*.{png,jpg,jpeg,webp}` (and the
  equivalent `cover/` and `papers/` patterns) at build/dev time and
  groups matches by shelf, then by project folder name. This is a
  Vite-specific feature — it only works for files under `src/`, which
  is why pages live there instead of in `public/`.
- **The carousel**: every shelf is built once by `buildBookshelf()`
  (section 5) and placed in its own evenly-spaced "slot" around
  `carouselGroup` (section 6). The floor arrows call
  `navigateCarousel()`, which rotates the whole group by one slot and
  updates which shelf is "active" (the only one whose books/drawer
  respond to clicks — see `activeShelf` in section 11).
- **The open book**: `buildOpenBook()` builds a fresh set of hinged
  pages every time you open a book. Each page is a `THREE.Group`
  (the "hinge") pivoting at the spine, with the actual page mesh
  offset to one side of it — rotating the hinge 180° swings the page
  from the right-hand ("unread") stack to the left-hand ("read") one,
  the same way a real page moves.

## Known simplifications (worth knowing about, not bugs)

- A flipped page's *back* side is a plain color, not a mirrored image
  — you're not meant to see the back of a page from the reading
  camera angle, so this wasn't worth the extra complexity yet.
- Pages are fully opaque, thin boxes rather than paper-thin curved
  sheets — a nice detail to chase later, not needed for the mechanic
  to work.

## Suggested build order from here

1. Add your real projects (title/color/description/slug) and drop
   their page images into the matching
   `src/shelves/<Shelf Name>/pages/<slug>/` folder.
2. Try a couple of values for `booksPerRow` and `bookHeight` to see
   what proportions look best once there's real content on the spines.
3. Add a subtle page-turn sound or a slight arc/lift mid-flip (a
   second GSAP tween on the hinge's position, timed alongside the
   rotation) for extra feel.
4. Consider a small camera-shake or dust-mote effect on open, if you
   want the reveal to feel more "special."

## Deploying for grading

`npm run build` produces a static `dist/` folder — push that to
Vercel, Netlify, or GitHub Pages for the public hosted link your
proposal commits to.
