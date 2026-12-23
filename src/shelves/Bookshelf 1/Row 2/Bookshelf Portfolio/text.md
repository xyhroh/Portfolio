# The problem
> Where the thinking goes missing
## What I kept seeing
Portfolios lead with finished screens. The sketches, the discarded options and the decisions that show how a designer thinks are nowhere on the page.
## Three portfolios, one question: how far is the first piece of reasoning?
- **Text list, phone scroll, image grid.** Chofi Chang, Juliann Mapletoft and Jastin Design all put outcomes first. Reasoning sat one click deeper.
- **The default is a grid of thumbnails.** Fast to scan, and silent on how any of it was decided.
## What it had to do
- **Goal 1, process.** A reader can say what a project was about and what I decided, unprompted.
- **Goal 2, feel.** A page turn is smooth and worth repeating, with no stutter or glitches.
- **Goal 3, legibility.** Body text is readable the moment a book opens, on laptop and phone.
Set before any testing, and each answered with evidence on page six.
## The chain from goal to format
Show the process, not just the result. Flipping pages reveals iteration. One book is one project. A shelf holds many, and grows.

# Why a book
> Sketches to fourth version
- **Shelf and table, rejected.** Too much wasted screen estate to show so little work.
- **Sticky notes became tabs.** Quick bookmarks that jump straight to a page inside a book.
- **Folders became the pipeline.** Drop a folder of images in, push, and a new book appears on the shelf. No code.
## Working with AI was the leap
It let me push past my own coding and keep my time on judgement calls: whether an interaction felt right, and whether the structure served the goal. Three.js, GSAP, a custom page-bend shader and Web Audio.
## Four versions to get there
- **01, one book, flat page.** A shelf inside my old portfolio. Almost no work visible.
- **02, books on a real shelf.** Spines you could tell apart, but no room for context.
- **03, cabinet with copy beside it.** The shelf stopped being the whole page.
- **04, darker, textured wood.** Prof Holger warned low poly reads as unserious.

# Survey results
> In person, task based, unaided
- **10** participants, **4** tasks each, no help
- **4.7 of 5** mean intuitiveness
- **10 of 10** finished unaided
## How much did people agree?
- Understood it without instructions: 9 strongly agree, 1 agree
- Would explore more because of the format: 8 strongly agree, 2 agree
- More engaging than a grid of screenshots: 7 strongly agree, 3 agree
- Flipping made me want to read the process: 6 strongly agree, 4 agree
- Could quickly tell what I did and why: 6 strongly agree, 4 agree
- **The pages were the right length:** 2 strongly agree, 1 agree, 3 neutral, 3 disagree, 1 strongly disagree
## The journey I mapped from the results
Land, curious. Enter, intrigued. Browse, excited. Open, delighted. Flip, engaged. Decide, informed.
## Which format would you rather read?
60% the books, 40% no preference. Nobody chose a flat grid of screenshots.

# The finding
> That went against me
## Length was the only statement to draw disagreement
Only 3 of 10 agreed the pages were the right length. Prof Michael made the same point independently: people will not flip through many pages.
## How many pages would you realistically flip through?
- 1 to 3 pages: 3 people
- 4 to 6 pages: 6 people
- 7 to 10 pages: 1 person
## So I capped every book at six pages
9 of 10 would not flip past six. Each project was rewritten around its central argument. Round two agreed unanimously; round three revised it.
## Every change traced back to what prompted it
- **Hiring managers skim, and a 3D scene first adds friction (Prof Michael).** A plain main page links to the shelf. Done.
- **Keep it concise (Prof Michael and survey).** Each book capped at six pages, later raised to 7 or 8. Revised.
- **Finding the shelf was the weakest task (survey).** The shelf is in the main menu and linked from the home page. Done.
- **Low poly may not be taken seriously (Prof Holger).** Darker, textured wood cabinet. Done.

# Industry check
> Two people who screen candidates
- **Person A:** 5 years in HR, media and design. Screens candidates as part of her work.
- **Person B:** manages a product design team.
Both saw my site and a grid portfolio, no walkthrough.
**Person A: "Skimmable is fine. But what is the point of skimming if all I see is a hero image that tells me nothing about how you think?"**
- Both agreed a grid is easy to skim, and both disputed that skimming is worth anything alone.
- Both raised smoothness unprompted.
- **B's verdict: a good way to show that context, and intuitive to use.**
## What that turned into
- **Discoverability:** the 3D shelf reads as interactable.
- **Mobile:** arrow buttons, not drag. Touch can't orbit, so controls sit on screen.
- **Accessibility:** orbit snaps back to front, so nobody gets lost in the scene.
- **Performance:** simple shapes and a static site keep the load light.
On a phone, books used to fill only the top sixth of the screen. The camera now centres on the active row, and shelf arrows moved to the bottom corners for one-handed reach.

# Round two
> And what I still do not know
- **About 3 seconds** to recognise the interface
- **10 of 10** finished unassisted
- **100%** agreed with the 6 page cap
A simpler front door: the shelf now sits behind a plain homepage. Two shelves, live now: skills above, projects below.
## Goals 2 and 3, settled by measurement rather than by eye
- **"It feels laggy."** Page shaders were compiling on first open. Now built while the page idles. No stall.
- **"Pages flash through each other."** A 26 mm curl against pages 2.4 mm apart. Each page now lifts by its own curl depth.
- **"Is it actually faster?"** I rebuilt the old version from git and timed both. Paint went from 1.8 s to 0.5 s, for 40% more download.
- **"Lighthouse says 100."** A manual pass found a 2.72:1 hint and five invisible tab stops. Now 4.83:1, and three real tab stops.
## What I still cannot claim
Three seconds is recognition on a second visit: both rounds used the same 10 people, most of whom I know. Goal 3 is only partly met, since I measured legibility rather than watching anyone read on a phone. Round three, overleaf, brought in a fresh group.

# Round three
> Six pages, once built, felt too thin
## What changed once it was real
Round one asked about page counts before the book existed. Built as double-sided spreads, a six-page book is over in three turns, and it felt like **too little substance** to be worth opening.
## So I tested the number itself
10 participants, 5 of them a fresh group tested live. Over several rounds they read books built at different page counts, and after each one I asked: **was this amount of pages overwhelming, underwhelming, or neutral?**
- **7 of 10** strongly agreed 7 to 8 pages was the right balance
- **5** new participants, not from rounds one and two
## Where the balance sits
- **6 or fewer:** underwhelming. Three turns and it ends.
- **7 to 8:** neither. Substantial, and every crucial step still fits.
- **More than 8:** overwhelming.
## What changed
Every project book now runs 7 or 8 pages, in the same order: problem, research, decisions, outcome, and what I would do differently. This book grew to seven to follow its own finding.
## What this still does not show
It measures how the length felt, not whether people finish, and only two people who hire have seen the site. Next I want to see how far visitors flip.
