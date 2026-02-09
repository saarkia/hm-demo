The plan is to create a website that can be hosted locally as a demo for H&M. We are solution engineers for Braze, the customer engagement platform. 

We will need to create a web-app that *looks like a mobile app experience for H&M*, and then integrate the Braze SDK in to it. 

This is the request that's come in from my colleague:

Homepage

Content Cards
Text-only banner at the top of the homepage (placeholder is fine)Ideally rendered via Braze Content CardsIf that’s hard, plain editable text is fine and I’ll talk to it as if it’s a Content Card in the demoIn-app Message
Clicking any element on the homepage fires a custom event (not session start)I’ll use that event to trigger an in-app message campaign in BrazeLogic can be totally fake, it’s just for demoPlaceholders are fine, I’ll build all creative and campaign setup on my side (connected to Jordan's workspace in 02 would be fab)

Notification centre
Content Cards
Bottom nav stays the same, except replace the shopping bag icon with a mail iconClicking it opens a simple Content Cards feed screenFeed can be basic, just needs to render Content CardsI’ll handle the cards content and setup in Braze

Also actually for the above if we just want to smoke and mirrors and hard code the notification centre and I'll just say they are content cards that is also fine and saves headache of testing integration. Maybe like 3 messages, most importantly one with a discount code and then maybe one with a seasonal release, and one with a loyalty update

And maybe same with the text on the homepage, which can just say "64 POINTS TO YOUR NEXT REWARD"



so maybe the prompt is this essentially:

Build a mobile-first web app in Next.js (App Router) + TypeScript that matches the H&M app homepage layout from the screenshots. This is a demo prototype.
Pages
/ Homepage/inbox Notification centreGlobal layout
• Constrain to max-width ~430px, centred on desktop.
• Use a mobile safe-area style top/bottom spacing.
• Fixed bottom nav with 5 icons in a rounded pill container:
Home, Search, Favourites, Profile, Inbox (mail icon)
• Inbox icon routes to /inbox.
Homepage (/) must match screenshot
The homepage is an image-based scroll (not a normal content layout).
Top banner
• Fixed at the top of the scroll content (not necessarily sticky), with red uppercase text:
64 POINTS TO YOUR NEXT REWARD
• Align/style like H&M: thin type, centred, lots of whitespace, subtle divider line below.
• Add a red plus icon on the right of the banner area (as per screenshot).
Scroll content structure (in this exact order)
1. Category label row over the hero image
Text: WOMEN
A small plus symbol beside it (like the screenshot)
Position it near the top-left over the image.
2. Hero image block
Large full-width image (use a placeholder if needed).
This hero image must be tappable.
3. Product price overlay on the hero image
• Add a small price pill overlay near the lower middle area of the hero image:
£27.99
• Include a tiny square icon to the left of the price (to mimic the UI).
4. Text button row under hero
Left-aligned text: PASTEL ROMANCE
Right side: arrow icon (→)
This row should look like a tappable section divider.
5. Second image block
Full-width image that begins below the “Pastel Romance” row (as in screenshot).
Can be a placeholder.
The overall page should feel like you’re scrolling through stacked image sections, exactly like the H&M app.
In-app message trigger (Braze event)
• On hero image tap, log a custom event for Braze:
hm_demo_home_hero_click
• Must fire only on click, never on page load.
• I will configure the in-app message campaign in Braze.
Notification centre (/inbox)
This can be smoke and mirrors (hard-coded), styled like a Content Cards inbox.
Scrollable list of 3 cards:1. Discount code (most important)
Title: £3 OFF YOUR TOTAL PURCHASE
Body: Use code BONUS3 at checkout
Code pill: BONUS3
Footer: Valid until 2026-04-07
2. Seasonal release
Title: Pastel Romance just dropped
Body: New season favourites are live now
3. Loyalty update
Title: Plus Member status achieved
Body: You're 64 points from your next reward
Braze integration (minimal, event logging only)
• Integrate Braze Web SDK and initialise on app load.
• Use env vars:
NEXT_PUBLIC_BRAZE_API_KEY
NEXT_PUBLIC_BRAZE_SDK_ENDPOINT
• Create lib/braze.ts:
Initialises Braze once
Exposes logCustomEvent(eventName: string)
If env vars missing, app still runs and Braze calls no-op (console.warn ok)
Deliverable
Vercel-deployable Next.js app.Homepage matches the screenshot layout (top banner + image scroll structure).Bottom nav present on both pages.Hero tap logs Braze event.