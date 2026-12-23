# Row 1 / Row 2

These two folders decide which shelf a book sits on.

  <Shelf>/Row 1/<Your Project>/   -> the TOP row
  <Shelf>/Row 2/<Your Project>/   -> the row BELOW it

Inside a project folder nothing changes:

  <Your Project>/cover/   one cover image (optional)
  <Your Project>/pages/   the page images
  <Your Project>/title/   one image for the left-hand page (optional)

To move a book between rows, drag its whole folder from Row 1 to Row 2
or back. Nothing else needs editing.

Notes
-----
- The old `pages/` folder still works and behaves as Row 1, so books you
  have not moved yet stay where they are.
- Books are laid out left to right in alphabetical order within their row,
  unless their `book.json` gives an `order`.
- `info.txt` in a row folder is the heading its books are listed under in the
  index beside the shelf.
- Each row shows one cover face-out while it has 4 books or fewer. Put more
  than 7 on one row and the extras wrap onto the row below.
- Pages must be named 1.png, 2.png, 3.png... Once a book has numbered pages,
  any other image in `pages/` is ignored.

text.md (optional, one per project folder)
  The same words as the pages, for phones and screen readers. "# " starts a
  page, "> " is the line under its title, "## " a heading, "- " a bullet,
  **bold** is bold. Without it the "Read as text" button is hidden.

book.json (optional, one per project folder)
--------------------------------------------
  {
    "title": "One More Cast",          name on the index, spine and cover
    "blurb": "Co-op fishing game",     one short line under it
    "role": "UX designer, 2026",       printed inside the front cover
    "contents": ["The problem", "Research"],   page names, inside the cover
    "color": "#331a06",                leather colour
    "accent": "#b0713a",               the bar beside its name in the index
    "row": 2, "order": 1,              where it stands, overriding the folder
    "hidden": true                     keeps it off the shelf
  }

Cover size
----------
2350 x 1467 px, one flat jacket: back 1033 | spine 284 | front 1033.
No cover file? A leather one is drawn from the title and colour in book.json.
