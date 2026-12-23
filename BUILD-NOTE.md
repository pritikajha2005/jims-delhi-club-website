# Build note: Jim's Delhi Club concept site

## AI tools used

- **Claude Code (Claude Opus 5.5) in VS Code.** Used for research, design direction, writing the HTML/CSS/JS, and automated browser testing.
- **Web search and page fetching (through Claude Code).** Used to research the restaurant across press listings, reviews, Instagram and hygiene sites.
- No AI image generation. Photos are licensed Wikimedia Commons images, chosen by looking at each one.

## Development workflow

1. **Research first.** I collected facts from The Skinny, Harden's (which quotes the Sunday Times review), Instagram and food-hygiene sites. I kept only facts that a source I could actually read confirmed.
2. **Decide what not to show.** Opening hours conflicted between sources (The Skinny says Thu to Sat; the Instagram bio says Mon/Tue 4 to 8 and is cut off). No prices or phone number were published. I left these out and pointed visitors to Instagram instead.
3. **Design direction.** I built the concept around the restaurant's own tagline, "Your local naanwich dealer": an editorial street-food zine look with cream paper, burgundy ink and a turmeric accent. Arched image frames reference Delhi's Mughal arches.
4. **Images.** Unsplash blocked automated access, so I switched to Wikimedia Commons, which has clear licence data. I viewed nine candidates, picked five, and compressed them from about 3 MB of JPEG to about 640 KB of WebP. Each photo is captioned as illustrative and credited.
5. **Build in stages.** I wrote the HTML structure first, then mobile-first CSS, then a small amount of JavaScript.
6. **Test in a real browser.** I drove headless Edge from a Node script. It checked for console errors and horizontal overflow at five screen widths, confirmed every image loads, and tested the mobile menu. It also took screenshots so I could review the design by eye.
7. **Fix, then re-test** (see below).

## What went wrong (and how it was fixed)

- **Unsplash blocked the automated image search** with an anti-bot page. I switched to Wikimedia Commons.
- **Wikimedia's search was overloaded** ("too busy" errors and rate limiting), which made queries return nothing. I diagnosed it from the raw API response and looked files up by exact title instead of searching.
- **Courier articles returned 403 Forbidden**, so I couldn't use them as verified sources. Facts I had only from search summaries of those articles (such as a "sourdough" naan) were left off the site.
- **A CSS specificity bug.** A list-reset rule (`ol[role="list"]`) silently overrode class margins, so the map and guide were cramped together. I fixed it by wrapping the reset in `:where()`, which has zero specificity.
- **Gaps between the words in a button.** The button used `display: inline-flex`, so each text fragment became its own flex item and got a gap. I fixed it by wrapping the text in a single `<span>`.
- **Text on the circular badge overlapped itself.** I fixed it with `textLength` on the SVG `textPath`.
- **An accuracy slip.** My first draft said the monthly menus include prices, which I hadn't verified. I caught it in review and removed it.

## What I learned

- I learned how CSS specificity affects styling and how using :where() can help avoid specificity conflicts. I also understood how mobile-first media queries and clamp() help create responsive layouts.

- I learned that researching a business accurately is just as important as designing its website. It is better to leave out uncertain information than to make assumptions. I also learned that AI-generated code needs to be reviewed, tested, and corrected rather than blindly accepted.

## With one more day, I would

- Ask the restaurant (as a real client) for official photos, current hours and prices, and replace the illustrative images.
- Add a lightweight "this month's menu" block that the owner could update from a single JSON file.
- Run a Lighthouse audit and a screen-reader pass (NVDA), and self-host the fonts for faster first paint.
- Add Open Graph tags and a share image, so links look good when posted on social media.