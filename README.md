# Jim's Delhi Club: concept website

A responsive, single-page concept website for **Jim's Delhi Club**, an Indian street-food takeaway at 72 Albert Street, Stobswell, Dundee (DD4 6QH). It was built for the LogoutSpells Tech Intern assignment.

> **Note:** This is an unofficial student concept. It is not affiliated with or endorsed by Jim's Delhi Club. For current menus and opening hours, use the club's Instagram: [@jims_delhi_club](https://www.instagram.com/jims_delhi_club/).

## Tech stack

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox, `clamp()` fluid type; mobile-first)
- Vanilla JavaScript (no frameworks or build step)
- Google Fonts: Fraunces and DM Sans

There are no npm packages, frameworks or backend.

## Project structure

```
jims-delhi-club/
├── index.html        # All page content and section structure
├── style.css         # Design tokens, components, responsive layouts
├── script.js         # Mobile menu, active-link highlighting, scroll reveals, live month/year
├── assets/
│   └── images/       # Optimised WebP photos + SVG favicon
├── README.md
└── BUILD-NOTE.md     # Assignment build note
```

## Sections

Navigation (sticky, with a mobile hamburger), Hero, About, Menu, Visit Us (with map and directions), Contact, and Footer (with sources and photo credits).

## Content accuracy

Every business fact on the site was checked against public sources in December 2026:

| Fact | Source |
|---|---|
| Address, Stobswell location, owner James "Jim" Ferrie, monthly-changing menu, butter chicken naanwiches, lamb stovies, bagel collab with Heather Street Food, earlier meal kits | [The Skinny (Mar 2022)](https://www.theskinny.co.uk/food-and-drink/news/dundee-venues-round-up-march-2022), [The Skinny listing](https://www.theskinny.co.uk/whats-on/dundee/restaurants/jims-delhi-club) |
| Naanwich, paco (paratha) and chaco (chapati) formats, chana masala, takeaway as the main trade, critic quote | Chitra Ramaswamy, *The Sunday Times* (Oct 2026), via [Harden's](https://www.hardens.com/az/restaurants/dundee/dd4/jim-s-delhi-club.htm) |
| "Your local Naanwich dealer" tagline, monthly menu highlights | [Instagram](https://www.instagram.com/jims_delhi_club/) |

**Deliberately left out:**
- **Opening hours.** The sources conflict: The Skinny lists Thu to Sat, and the Instagram bio currently lists different days.
- **Prices.** None could be verified.
- **Phone, email and ordering links.** None were found in published sources.

In each case the site sends visitors to Instagram instead.

**Images:** All photos are illustrative, from Wikimedia Commons under CC BY / CC BY-SA licences, and none are from the restaurant. Each one is captioned and credited in the footer.

## Run locally

No build step is needed. Either open `index.html` directly in a browser, or (recommended, so the map embed behaves like it will in production) serve the folder:

```bash
cd jims-delhi-club
python -m http.server 5173
# then open http://localhost:5173
```

Alternatively, run `npx serve .` (Node) or use the VS Code "Live Server" extension.

## Deploy to Vercel

**Option A: Vercel dashboard (no CLI)**
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Other**. Leave the build command empty and set the output directory to `./`. If the repo root is the parent folder, set **Root Directory** to `jims-delhi-club`.
4. Click **Deploy**. Vercel serves `index.html` as a static site.

**Option B: Vercel CLI**
```bash
npm i -g vercel
cd jims-delhi-club
vercel        # preview deployment
vercel --prod # production deployment
```

## Accessibility and quality notes

- Semantic landmarks, a skip link, `aria-expanded` on the menu button, and Escape to close the mobile menu
- Visible `:focus-visible` outlines; touch targets of at least 48px
- All text/background colour pairs meet WCAG AA contrast (lowest is 4.85:1, on large headline text)
- `prefers-reduced-motion` disables the ticker, badge spin and scroll reveals
- If JavaScript fails, all content stays visible (progressive enhancement)
- Tested in headless Edge at 360, 390, 768, 1024 and 1440px: no horizontal overflow, no console errors, all images load, mobile menu works
