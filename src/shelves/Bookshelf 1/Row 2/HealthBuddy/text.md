# The problem
> SingHealth HealthBuddy, redesigned
## What it is
A mobile app from SingHealth that lets patients manage appointments, prescriptions, payments and health records in one place. It works. It is just hard to use.
## What is wrong with the home screen
- **Everything competes.** Coloured blocks stack down the page with no hierarchy, so nothing reads as more important than anything else.
- **The pink block breaks the brand.** A separate palette for one section, which makes it read as a different product.
- **Five small icons in the navigation bar.** Too small to hit accurately, which older respondents raised directly.
## The core problem
The interface gives almost no visual feedback, so users cannot tell whether an action registered. They tap again, and again. Combined with a cluttered home page and a dated palette, a functional app feels unreliable. **Nothing here is a missing feature. Everything here is a design problem.**

# What else exists
> NUHS and HealthHub, the two apps patients compare it against
## NUHS
- **NUHS gives appointments the whole top of the screen.** One obvious primary action, with a graphic that explains itself.
- **One palette, one icon set, essential features only.** The navigation bar is minimal, and switching dependents has a visible cue.
## HealthHub
- **HealthHub uses side-scrolling modules.** Dependents and health programmes get depth without lengthening the page.
- **Government banners stay minimal.** Promotional content is present but never outranks the patient's own tasks.
## What both do that HealthBuddy does not
Both decide what matters most and give it the top of the screen. Both hold one palette across the whole app. HealthBuddy has the same features and more, and surfaces none of them in priority order. **The gap is hierarchy, not capability.**

# Research
> 16 respondents, and 13 or 14 app users per question
- **13 of 13** book appointments in the app
- **9 of 13** are satisfied overall
- **6 of 14** rated the navigation bad
- **4 of 14** said the interface looks dated
## The finding that shaped everything
Users are satisfied with what the app does and unhappy with how it feels. 9 of 13 were satisfied overall, yet 6 of 14 rated the navigation bad. That rules out a feature rebuild and points squarely at interface work.
## What people actually use it for
- View or book appointments: 100%
- Check queue status: 69%
- Pay bills: 54%
- Access medical records: 46%
- Manage dependents: 8%
Appointments, queue and payment are what the app is for. On the current home page none of the three is given priority.
## Who I designed for
- **Mdm Tan, 72.** Diabetes and hypertension, monthly follow-ups. Needs bigger text, keeps pressing the wrong thing.
- **Jeremy, 26.** Post-surgery. Books on the go and checks the queue to time his arrival. Appointment details are spread across screens.
- **Natalie, 26.** Generally healthy, occasional screenings. Finds the UI dated and slow for quick actions.

# Objectives 1 and 2
> Paper, then low fidelity, then high
## Objective 1: put the three things people came for on the landing page
Appointments, queue number and payment, visible at a glance after login, without digging.
- **Paper.** Appointment, queue and payment stacked as separate blocks.
- **Low fidelity.** Queue and payment merged into one row. The full queue list was redundant, so it shows only your number and the current one. That freed a row for medicine and results.
- **High fidelity.** Drop shadows separate sections without boxing them in. Orange carries the single most urgent item.
## Objective 2: make the rest of the page one system, not a stack of sections
- **One grid for everything secondary.** HealthUP sits in the same layout as medicine, results and dependents, so the page stops reading as unrelated blocks pushed together.
- **Specialty care stays side-scrollable, with a See all.** Depth without length, and a way out for people who know what they want.

# Objectives 3 and 4
> Navigation, and telling people it worked
## Objective 3: rescue Scan and Save from the Favourites tab
Scan and Save is one of the most convenient things the app does, and it was buried three levels deep where nobody would find it by accident.
- **The More icon goes, a QR scanner takes the middle slot.** One tap from anywhere, in the easiest position on the bar to reach with a thumb.
- **Fewer icons, bigger targets, a drop shadow to lift the bar.** The old bar shared its colour with the background behind it.
## Objective 4: answer the user every time they act
**Every action now has a state.** Paid and unpaid on bills, to order and to collect on medicine, registered on the queue. This is the fix for the repeated tapping.

# Before and after: home
> The home screen, where every session starts
## What moved up
Queue number, next appointment and payment now sit in the first screenful. App users open it for appointments (13 of 13), queue status (9) and bills (7).
## What moved down
The stacked coloured blocks became one grid with one palette. Touch targets grew, and the pink section that read as a different product is gone.
The original is shown logged out and the redesign logged in. I only had the logged-out screen to compare with, so judge the layout, not the content.

# Before and after: tasks
> Medicine and payment, the two tasks with no feedback
- **Medicine.** To order and to collect are states now, visible without navigating. Reminders sit in a plain list. The illustrations that filled half the page are gone.
- **Payment.** Paid and unpaid tags give an answer the old screen never did, and history sits on the same page. **Still missing: a "processing" tag.** A payment can take 3 working days to show, and I designed as if it were instant.

# What I would change
> Reviewing my own redesign against Apple's guidelines
## The promo still owns the top of the screen
My first objective was to put appointments, queue and payment where people could see them at a glance. The video banner is still above all three. It is the single clearest thing left to fix, and I kept it because the original had it, which is not a reason.
- **A hamburger menu is not an iOS pattern.** Apple's guidelines want a large title that collapses on scroll. My header is a centred wordmark with a drawer on the left, which is a web habit.
- **The tab bar has no labels.** Five custom icons, no text. Objective 3 was about navigation clarity, and unlabelled icons work against it, especially for Mdm Tan.
- **Two colours compete as the tint.** Teal carries the primary button, orange carries the selected tab and urgent times. Apple expects one tint for interactive elements; right now neither reliably means "tap this".
- **The QR button sits in the tab bar.** A tab bar holds destinations, not actions. It solves discoverability, which was the point, but it is a deliberate break from the platform and should be argued rather than assumed.
- **No dark mode, and no loading, empty or error screens.** Semantic system colours would give dark mode almost for free, and a health app that cannot show a failed load is unfinished.
## And the evidence gap
16 respondents, 81% aged 18 to 29, one over 70, for a redesign whose hardest case is an elderly patient. Mdm Tan is built from secondary research, not from watching anyone of that age use the app. The redesign was never tested against the original, so every claim here is reasoned from survey findings rather than measured. **That test is the next thing I would run, and it would decide most of the list above.**
