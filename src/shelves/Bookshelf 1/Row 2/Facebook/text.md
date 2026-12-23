# The problem
> A UX evaluation of the Facebook mobile app
- **3.07 billion** monthly users in 2025
- **21 years** of features added since launch
## Our hunch
Facebook started as a university network and grew into news, groups, video, shopping and games in one app. At three billion users, even a small inefficiency costs millions of people time every day. We suspected the app now holds **more features than people can navigate.**
## What we set out to do
Find where the interface gets in people's way, prove it with evidence, and propose simpler task flows for the problems that matter most to the people who actually use it.
## How we got there
- Survey: 27 users
- Personas: 3 user groups
- Journeys: 3 tasks mapped
- Heuristics: 9, against 2 rivals
- Flows: 3 redesigned
## The project
A group project for UX2570, User Research, in 2025. The report evaluated the app and proposed new task flows, and a clickable prototype followed. Nothing shipped. The last page covers what we did not test.

# Research
> A survey of 27 Facebook users
- **67%** of respondents were aged 18 to 29
- **16 of 27** have used Facebook for over 5 years
- **23 of 27** also use Instagram
## The first surprise
Facebook is seen as an older people's app, but **young adults were our largest group**, and they come for creator content more than family updates. Nearly all of them also use Instagram, so they judge Facebook against a much cleaner rival every day.
## What they use Facebook for
- Entertainment: 26%
- Keeping up with people: 19%
- News and information: 11%
## Share of users rating a feature poorly
1 or 2 on a 4-point scale. Not everyone rated every feature.
- Stories and reels: 69%
- Ease of reaching the content you want: 52%
- Search accuracy and relevance: 50%
## Complaints clustered into three problems
- **Weak content hierarchy.** Friends, ads, reels and suggestions share one endless feed.
- **Search that cannot narrow down.** Results mix content types and outdated posts.
- **Posting is cluttered.** Too many options compete on one screen.

# Who we designed for
> One persona for each user group in the survey
- **Daryl, 25,** college student, 67% of users. Wants posts from creators he follows, and to post his own easily. Stuck on a cluttered post screen and search with no filters.
- **Marie, 36,** homemaker, 25% of users. Wants news, and reliable pages for restaurants she is considering. Stuck on suggested posts mixed into her own, and outdated search results.
- **Seng Hock, 61,** retiree, 7% of users. Wants to see what his friends are up to, and to avoid scam ads. Stuck on having no way to search only his friends' posts.
## Nine tasks became three
We listed the tasks each persona struggles with, then kept the ones that cut across groups.
- **Feed curation:** all three personas
- **Searching posts and pages:** Marie and Seng Hock
- **Post creation:** Daryl. It stayed in despite one persona because the survey flagged it independently.
Interacting with posts and ad safety each affected one persona and were left out.

# Where it breaks
> Daryl's journey through making a post
- **Discover, neutral:** feed cluttered with ads
- **Browse, easy:** "What's on your mind?" doesn't read as Post
- **Create, frustrated:** many buttons and settings for one simple action
- **Post, relieved:** no issues
- **Reflect, neutral:** messy layout around his post
## The pattern across all three journeys
Each persona's mood drops at the step where the interface asks for effort that the task does not need. For Daryl it is the post screen. For Marie, removing one unwanted post takes three taps, and she has to repeat it for every post until she gives up. For Seng Hock, two layers of search filters contradict each other.
## What that told us
The fix is rarely a missing feature. It is **removing steps and separating content** that Facebook currently piles into one place.

# Diagnosis
> A heuristic evaluation against Instagram and TikTok
Severity runs from 0 (none) to 4 (critical).
- **System status, 3.** "Posting..." with no progress bar. Instagram shows one.
- **Match the real world, 3.** Friends, ads, groups and reels in one scroll. TikTok splits them into tabs.
- **User control, 3.** Reels and Watch trap you in endless scroll with no way back to the feed.
- **Consistency, 2.** Reels, Watch, Videos and Stories overlap in meaning.
- **Error prevention, 2.** Share publishes instantly, with no preview or audience check.
- **Recognition over recall, 3.** No "recently viewed". Saved items sit three menus deep.
- **Efficiency, 2.** Settings are text-heavy and nested across submenus.
- **Minimalist design, 3.** Too many modules, buttons and ads in one view.
- **Help, 3.** Help Center is four taps away and opens outside the app. Rivals do this too, and score 1.
**Facebook scored 2 or 3 on all nine.** Instagram and TikTok scored 0 on eight of them, so these are solvable problems, not limits of a social app.

# Feed curation
> Decision 1, for all three personas. Stop making people clean up their own feed
- **Today, 7 steps, repeated for every unwanted post:** open app, Facebook feed, scroll past Stories and People You May Know, meet a recommended post, tap More options, tap Not interested, repeat for every post.
- **Proposed, 3 steps, once:** open app, Facebook feed, For You tab.
## What we changed
A tab that shows **only accounts you follow**, so there is nothing to dismiss. The report called it For You. The prototype has Friends beside Explore and Groups.
## What we ruled out
A faster "Not interested" button. It saves taps, but people still curate one post at a time.
## What we missed
Facebook already had this. **Feeds** has shown posts without suggestions since 2022, and **Friends** since March 2025. Our report mentions neither. The better question is why people still clear posts by hand when those tabs exist.

# Posting and search
> Two smaller decisions, shown in the prototype
## Decision 2: post creation
For Daryl. Status, audience and add-ons used to compete on one screen. Hiding them would hurt regular posters, so they became **one row of icons** above the keyboard, and the message comes first.
## Decision 3: search
For Marie and Seng Hock. Results mixed people, posts and dead pages. TikTok's separate tabs showed that splitting types cuts the noise, so the **filter button sits beside the search box**. You choose posts, users or groups, and a date, before you scroll.
## What it saves, on paper
Search goes from 8 steps to 7. Posting keeps the same steps, but you can write and set options in either order. Those are small savings, so **the real test is whether people find the right post sooner**.

# What I would do next
> Honest limits of this study
## The new flows were never timed
The prototype came after this study, and I have no test results for it, so "fewer steps" is a claim, not a result. Next I would time how long each persona takes to reach content they want, in today's app and in ours.
## The survey was small and lopsided
27 people, and only two elderly users. Seng Hock's needs rest on very little data. I would recruit older users on purpose, since they are the group Facebook is supposed to serve best.
## We scored the heuristics ourselves
A team that already suspected clutter will tend to find it. Watching real users attempt the three tasks would test whether our severity scores hold.
## Problems we found but did not solve
Accidental publishing, terminology drift between Reels, Watch and Videos, and scam ads. Seng Hock's fear of scams especially deserves its own study.
**The lesson I took: at Facebook's scale, the best fix was often taking a step away, not adding a feature.**
