# How the work splits
> Working with Claude: what I tried in 2026, and what I kept
I design first. Claude lets me keep going past the prototype, into a working website, a 3D bookshelf and a game. These pages show how I work with it, where it helped, and where I had to overrule it.
- **52** saved versions of this site since September
- **13 + 2** skills installed in this project, and two I made
- **5** versions before I approved one dragon
## Four things that came out of it
- **A site I can keep editing.** Built with Claude Code.
- **My design rules as a skill.** Taken from my own work.
- **3D made on my own computer.** A picture in, a model out.
- **A model written as a script.** The workflow I use now.
## How the work splits
**Mine:** the brief, the references, what to keep, what to throw away, and testing the result. **Claude's:** the code, the repetitive checks and first drafts. That includes these pages: Claude drafted them from my project files and my answers to its questions.

# Building this site
> Claude Code, from an empty folder to a live page
- **I add pages.** Images go into a folder named after the book.
- **Claude edits.** It changes the files in my project directly.
- **I push.** From GitHub Desktop, when it is ready.
- **It goes live.** GitHub builds and publishes the site.
## I can add a book without Claude
A new book needs no code. I drop in a cover and numbered pages, and the shelf builds the 3D book, the page turning and the menu entry from the folder.
## Giving Claude a map
A skill called graphify draws a map of the site's code, and a rule in the project makes Claude check it before opening files. The full map has 898 points, including the installed skills.
## It also catches my mistakes
Asked to review the whole site, Claude found three unfinished books that opened to my résumé, and a survey counted as 17 people on one page and 16 on another.

# Using skills
> A skill is a folder of instructions Claude reads before it starts
Without one, Claude falls back on the same safe design it gives everyone. I installed a pack of 13 design skills in October. For the latest polish I brought in two on purpose, taste-skill and unslop.
- **portfolio-review:** reading the whole site the way a hiring manager would. It gave a ranked list of problems, starting with placeholder books and numbers that did not match.
- **taste-skill:** light and materials on the bookshelf. Leather that keeps its grain and colour under the lamp.
- **unslop:** a polish pass on my own layout. My covers and cards kept, with the rough parts cleaned up.
- **graphify:** finding its way around the code. The map on the previous page.
## What a skill does not do
It does not know my taste. The first redesign had skills loaded too, and I sent it back. A skill gave better results once I said exactly which parts of my design to leave alone.

# Making my own skills
> When I kept repeating myself, I wrote it down once
## My design language
Its nine reference pages come from my 46-page HealthBuddy document, so Claude learns from work I had already done by hand. Inside: one main file of rules, seven guides, one page template and the reference pages.
## Rules it holds Claude to
- Group with space and soft fills, not outlined boxes
- Screenshot on the left, notes on the right
- Use my pages as a reference, never a template to copy
- Do not invent evidence
## Creatures from a reference sheet
The second skill came out of my game. I generate a reference sheet with AI first. After five versions of one dragon I had a list of what went wrong each time, so I turned it into steps: trace real points from the sheet, build, paint, animate, then compare side by side before showing me anything. The next creature starts from that list.
## Why bother
A prompt is gone when the chat ends. A skill carries over, and I can correct it. This book was laid out with the first one.

# Working with agents
> Giving Claude a job, not a question
- **On this website.** Claude Code reads the project, edits it, runs it and checks its own screenshots.
- **Several at once.** Separate agents take separate parts of a job, then the results are brought together.
- **Inside other apps.** It works in Blender, ComfyUI and Roblox Studio, not only in the chat.
- **On my Roblox game.** It writes the scripts, tests in Studio and logs what it did. I play it and decide.
## An agent forgets, so the project remembers
Every new chat starts from nothing. My game has a folder of linked notes, and the first one tells Claude to read it before doing anything else. Every session ends with a log entry. It has to say what was not tested yet, so I know what to check when I play.
## "Fixed" is a claim, not a result
I could see holes in a dragon's body while it flew. Claude found a cause and called it fixed, more than once. Each fix was reasonable. I kept playing until the holes were gone. The five causes: far-away meshes were being simplified, thin skin had no back side, wings swung too far down, stray gold flecks looked like gaps, and legs were left open at the hip.
## What I took from it
A fix counts when I have seen it work in the game. Claude can test a lot by itself, but its explanation of a bug is still a guess until someone plays it.

# Making 3D locally
> ComfyUI, running on my own graphics card
ComfyUI generates images and 3D shapes on my own computer. Claude helped me set it up, and I built my own workflows in it, including one that turns a picture into a 3D model.
## From a picture to my game
ComfyUI gave me a dragon egg made of 2.4 million triangles, far too heavy for Roblox. Claude cut it to about 12,000 in Blender, and it is now the model for every egg in the game.
- **One clean picture.** A large image with the background removed matters more than any setting.
- **It guesses the back.** Anything the picture does not show, such as the belly, is made up.
- **Memory is the limit.** With 8 GB, a shape takes about 15 minutes, and Photoshop had to be closed.
## Good for an egg, not for a dragon
A solid object that sits still works well. A creature that has to flap, walk and change colour needs separate parts, and this gives one lumpy piece.

# A better way to 3D
> With Opus 5.6, Claude writes the model as a Blender script
**The adult dragon, straight from the script.** No sculpting and no generated mesh. It comes with a 48-bone skeleton and idle, walk, fly and roar animations.
## Picture to 3D, against written as a script
- **Shape:** one mesh guessed from one view, against separate parts traced from the sheet.
- **Colour:** guessed per face, so it came out patchy, against chosen per part and changed in one list.
- **Moving:** cut apart afterwards, which left holes, against closed parts that turn on their own joints.
- **Changes:** clean it all up again, against change the script and run it again.
The baby dragon took five versions from its AI-generated reference. The first one redesigned the dragon, so the rule became "trace, don't imagine".

# Where I overruled it
> Claude gets the general idea, then does too much
## The bookshelf
I asked for something more professional. Claude simplified the shelf and swapped my leather covers for plain ones, and it looked more childish, not less. I kept its reading column on the left and brought back my covers and a proper shelf.
## The badge
It put my photo on the badge and turned it blue. I had not asked for either. My plain badge went back on the site.
## What worked better
- Naming what must stay, such as the leather covers
- Attaching a picture of the card layout I liked
- Keeping it all in git, so a bad round can be undone
## What I still cannot claim
- How much time it saves. Nothing here was timed
- That the script workflow suits every model. So far it has made dragons
## What I would tell another designer
Claude is quick at getting to a version you can react to. Knowing which version is right is still your job, and having your own version to compare it with helps.
