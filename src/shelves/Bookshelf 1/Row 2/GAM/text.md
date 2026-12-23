# The problem
> Pinpoint, a bowling coach in your pocket
**Bowlers practising alone can feel a throw go wrong, but can't tell which part of their delivery caused it.**
## What Pinpoint does
An Android app that films your delivery from a tripod, splits it into the seven phases of a bowling throw, and shows where each one differs from the ideal position. It ends with **one clear thing to fix next**.
## How might we
help bowlers who practise without a coach see and fix mistakes in each step of their delivery, by themselves?
## My role
Product manager and UX/UI designer on a school team project. I ran the survey and competitor review, built the personas and flows, and designed every visual iteration in Figma. **A separate tech team builds the Android app**, using my prototype as the design direction.

# Research
> A survey of 21 bowlers and a review of 6 apps
- **57%** can't tell what they're doing wrong
- **76%** rate their own mistake-spotting 1 or 2 of 5
- **86%** have never had a bowling coach
## Who answered
Mostly casual bowlers: 81% bowl just for fun and 76% bowl less than once a month. Half don't try to improve at all, and the rest rely on friends' tips and YouTube. **Nobody uses a coaching app.**
## The gap in the market
General tools don't know bowling, and bowling tools don't coach.
- **Form Check** reads your body and coaches you alone, but does not know bowling.
- **Dartfish** only measures what you draw yourself.
- **BowlersNetwork, Witsee and LaneTrax** know bowling, but do not read your body or coach you.
- **Ten Pin Doctors** knows bowling and reads your body, but needs a human coach in Michigan.
- **Pinpoint** aims to do all three.
## Borrowed and avoided
Borrowed: skeletons on your own video (Form Check) and a green or red verdict you read without reading (Ten Pin Doctors). Avoided: **walls of unranked numbers** (Witsee, LaneTrax).

# Who it is for
> Two personas from the survey
## Chloe, 23
The casual newcomer, bowls every 1 to 2 months.
- **Wants** one simple thing to fix before the next outing.
- **Stuck on** friends' tips that conflict, and nobody free to film her.
- **Design focus:** film herself without a friend, in under a minute.
## Hafiz, 31
The self-taught improver, a weekly league bowler.
- **Wants** proof of what to change, compared step by step.
- **Stuck on** an average of 150, and doubts that tracking is accurate.
- **Design focus:** show the proof, with overlays and joint angles against the ideal.
## Chloe's first visit with Pinpoint
Her journey map showed where the app needed the most help.
- **Discover:** a friend shows her the app.
- **Set up:** tripod 3 m away, pair an earpiece. Her lowest point.
- **Practise:** hears a cue when her pushaway is late.
- **Review:** sees her shot beside the ideal.
- **Return:** checks her progress a month later.
## What that decided
71% of bowlers worried about camera setup and 62% about needing someone to film them. So setup became a **guided tripod walkthrough with a live framing check** that turns green when the bowler is in frame.

# From research to structure
> The seven phases became the unit of feedback
Stance, approach, pushaway, backswing, power step, slide, finish. 81% wanted a phase-by-phase comparison with the ideal, more than any other feature, so every screen speaks in these seven steps.
## What the sketches tested
The flow from setup to the live camera, since setup was the biggest worry. The second pass added a landscape camera, frame-by-frame review with compare, and a phase picker for the ideal position videos. When every feature sat on one menu it looked cluttered, so **videos got their own menu** and recording shares one with live feedback.

# What I cut
> Scope for the first version, and the reason for each call
## First
- **Phase-by-phase comparison.** 81% wanted it, more than any other feature.
- **One "fix this first" tip.** 62% asked for it, and a list of faults overwhelms a beginner.
## Cut
- **Precise motion capture.** Phone tracking can lose a fast-moving arm, so each phase is compared with an ideal position instead.
- **Copying a pro bowler.** Only 10% wanted to be compared with a top pro.
- **Charging bowlers.** 76% chose a free option and nobody chose a subscription, so the plan is for alleys to pay.
## Later
- **iPhone version.** 52% of the bowlers use Android, so it goes first. The other 48% come next.
- **Neon colour system.** Engineering time went to the camera, pose detection and analysis.
- **Social feed and trading cards.** One competitor buried its app under them. Coaching comes first.
- **Counting fallen pins.** Pins hide behind each other on camera, so bowlers type the score.
## How I would know it works
My pass marks: a bowler **sets up alone in under 3 minutes**, finds the "fix this first" tip **in under 30 seconds**, and can explain what a sound cue meant. The first round only timed menu to record, so the next one has to cover these. For the business, the measure is whether bowlers come back more often at one or two trial alleys.

# Finding the look
> Every version after the first concept, and why four were replaced
- **v2, black and orange. Too serious.** Feedback said it did not feel like bowling, and 81% bowl for fun.
- **v3, wood and carpet. Too literal.** Wood and carpet looked dated. Its scoresheet frames survived.
- **v4, ivory and navy. Neither theme nor function.** Less texture, but it still looked aged.
- **v5, ink and amber. Right structure, no place.** The layout stayed, but it felt like office software.
- **v6, neon. Kept.** Alleys are dark and neon-lit, and in one the light versions hurt the eyes.
## Colour carries the verdict
Cyan is the system, green is clean, pink means fix this, amber means check this. The aim is a verdict you can read between shots. The next round of testing will time it.
## The theme does work
The seven phases are drawn as **scoresheet frames** and the ball path as a real lane. Neon lines also stay readable over dark video.

# What got built
> The working Android build in testing, made by the tech team
- **Ball path.** Speed and board positions down the lane, read off one side-of-lane camera.
- **Boards at each distance.** The board the ball crosses at 15 and 30 ft, and its entry board at the pins.
- **Approach Form.** One tab away, checking the delivery against the reference.
## Why it isn't neon yet
Colour was left out on purpose. Engineering time went to camera capture, pose detection and the analysis, and a plain shell was enough to test with. **If the flow fails, no amount of colour rescues it.**
## Design update: error callouts
Instead of only seeing that a shot went wrong, the bowler sees **where along the path** it went wrong, read in the order the ball meets each target: laydown, arrows, entry.

# Validation
> Five bowlers, tested at the alley, against the previous build
- **5 of 5** chose the new build on all three head-to-head questions
- **5 of 5** trusted the analysis after trying to cheat it
- **2.4 seconds** average time from menu to record
- **5 of 5** rated both recording tasks very easy
- **5 of 5** found the audio guide and drills more helpful
- **4 of 5** said it motivated them to keep going
## How it was run
A side-by-side comparison in the venue the app is used in. Each bowler set up a recording, read a result and found a drill on both builds. All five could see the interface clearly in the alley's lighting and agreed it **felt made by someone who knows bowling**.
## What this does not prove
- **Five is a think-aloud sample.** It shows the flow works and nothing is broken, not how big the improvement is, so results are counts, not percentages.
- **Both builds were seen in one session,** so order may have shaped preference.
- **The build they tested uses one accent colour.** The neon design has not been tested yet. It comes once the flow is confirmed.
## Next round
12 to 15 bowlers with the order counterbalanced, a SUS score for each build, and questions on comprehension, glanceability, trust, motivation and setup.
