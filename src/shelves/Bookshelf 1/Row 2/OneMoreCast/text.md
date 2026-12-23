# The problem
> One More Cast, a cozy co-op fishing game for mobile
## What it is
A free-to-play mobile game where friends fish together at a shared dock. It is built for short sessions: cast, chat, catch something, and leave whenever you like.
## The problem it answers
Casual players want to spend time with friends, but schedules and coordination get in the way, and most mobile games either demand long sessions or interrupt them with ads.
## My role
A team project of six. **I worked on the high fidelity prototype in Figma**: the screens players tested, and the version each round of feedback on the following pages was built back into.

# Research
> A survey of 10 casual mobile gamers
- **60%** play under 15 minutes a session
- **90%** say frequent ads ruin a relaxing game
- **80%** rarely or never play with friends
- **70%** would help community goals while friends are offline
## The finding that shaped everything
Players want **social presence, not social obligation**. Of those who named a barrier to playing together, 43% said schedules and 43% said the effort of inviting or joining. Chat was mostly neutral or a bonus.
## Where the gap is
No mobile-first game makes cozy social fishing the whole experience. Webfishing does it on PC, Heartopia treats fishing as one hobby among many, and mobile fishing games lean realistic and competitive.
## What the research decided
- **A loop that fits five to ten minutes,** with no penalty for leaving mid-session.
- **No forced ads.** Cosmetics and a season pass were the most accepted ways to pay, 40% each.
- **Joining a friend in one tap,** with parallel play in shared spots as the default and chat optional.
- **Community goals that progress while friends are offline,** which answers the schedule problem directly.

# The prototype
> High fidelity, built in Figma at iPhone landscape size
- **Play comes first.** The play button is the largest thing on screen; friends and settings sit beside it.
- **Two taps into a friend's room.** Host, player count and lock on every room, plus search by code. The research asked for one tap; testers got in with two.
## The game screen
- **Menus at the edges.** Shop, quests, gifts, friends and outfits run along the top and bottom, so they open without stopping play.
- **Movement under the left thumb.** A floating stick in the lower left, where a thumb rests holding a phone sideways.
- **Casting under the right.** One large button for the one action the game is about.

# Testing
> Three rounds, three new playtesters each
## How it was tested
Think-aloud sessions with casual mobile gamers aged 18 to 30, then a short survey. Percentages count survey answers, not the nine players.
## Results by task
- **Join or create a room:** 100% rated it very easy, 0 hints, 11.8 s median
- **Play the fishing loop:** 77.8%, 2 hints, 26.3 s to a catch
- **Find friends and chat:** 100%, 1 hint, 6.1 s to the friends list
- **Find the shop and season pass:** 91.7%, 3 hints, time varied widely
- **Check inventory and fish index:** 100%, 0 hints, time not recorded
- **Customise a character:** 100%, 3 hints, time not recorded
## The ratings and the hints disagree
Almost every task was rated very easy. But the shop and the character customiser each needed three hints, the most of any task, and shop completion time varied widely between players. **The ratings said the design worked; the hints showed where it did not.** That is where most of the iteration went.

# What testing changed: play
> Playing, and talking while you play
## Controls split across both thumbs
- **Both thumbs, not one corner.** Tested against the mid fidelity layout, players did better with movement and casting on opposite sides.
- **The bite is unmistakable.** One player could not tell when a fish was biting, so the cast button and the character now both react.
## Chat moved off the middle of the game
Players said the centred chat covered too much of the game. Both layouts had been sketched on paper, and testing settled it: docked left, chat can be glanced at without leaving play.

# What testing changed: shop
> Inventory, shop and outfits
## Inventory became part of the game
A separate screen made players re-scan to work out what they could do with a fish. As an overlay, the inventory reads as part of the game, and the fish index got its own button instead of being mixed in.
## One crowded screen became two clear ones
The shop lived inside Appearance, so players lost track of whether they were buying or dressing up. It became a standalone store for bundles and the season pass, plus an in-game shopkeeper. The outfit screen dropped its dark background, which testers called too drab for a cozy game.

# Outcome
> And what I would test next
- **72.7%** of survey answers rated navigation very easy
- **27.3%** rated it easy
- **9** playtesters across three rounds
Where the research landed: a room quest gives everyone at the dock a shared goal, and timed events run about ten minutes, the length of the sessions players said they actually have.
## What worked
Patterns players already knew from cozy games carried most of the interface. Little prompting was needed; only the newer ideas, like a shopkeeper you walk up to, took a moment to find.
## What I would do differently
Nine playtesters and a ten-person survey are enough to find friction, not to prove it is gone. Ease ratings are self-reported, and the hint counts already contradicted them once. The store and season pass were tested for whether players could find them, never for whether they would pay. Next I would time the shop task properly, the one whose completion time varied widely, and test the store with people new to the game.
