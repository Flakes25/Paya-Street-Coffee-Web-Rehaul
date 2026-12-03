# Paya St. Coffee: Website Rehaul

A mobile-responsive single-page application (SPA) that redesigns the website of **Paya St. Coffee**, a coffee shop in Pampanga, Philippines. Built with React (JavaScript), React Router, Bootstrap classes and a Bootswatch theme.

- **Student:** Pecson, Mari Veihbriell S.
- **Section:** CPE -  201

---

## 1. Client reference

- **Current website (the one being redesigned):** https://payast.coffee/
- **Facebook:** https://www.facebook.com/payast.coffee/
- **Instagram:** https://www.instagram.com/payast.coffee/

Background research sources:

- Pampanga360 profile of the shop: https://pampanga360.com/?p=3958
- Brews of Pampanga cafe guide: https://brewsofpampanga.blogspot.com/2024/09/caffeine-lovers-paradise-pampangas-cafe.html
- Window Seat PH cafe guide: https://www.windowseat.ph/?p=624034

---

## 2. Background of the startup

Paya St. Coffee is a homegrown coffee shop in San Fernando, Pampanga. It began with a group of friends who wanted good coffee at an affordable price, and it grew by word of mouth. According to a local profile, the name "Paya St." has no deeper meaning: it was the only business name approved during their permit registration. The name stuck and sparked curiosity.

The first shop is a small, cozy spot in Don Ramon Village, San Agustin, San Fernando. The shop is known for its **Sea Salt Latte** and signature iced **Paya Coffee**, and it also sells merch such as shirts and stickers. The current website lists six branches across Pampanga: Greenfields, Orchard and Don Ramon (San Fernando), Mexico, New Point Mall (Angeles City) and SM Clark (Mabalacat).

The founders' first names (Lester, Lianne and Marty) come from the public profile above. Founding years were not confirmed, so none are shown.

---

## 3. Why the current website needs improvement

Observed on https://payast.coffee/ while preparing this project:

1. **Placeholder content is live.** One event still shows "Lorem Ipsum" filler text.
2. **Empty events.** Events are titled "Paya Event #1" to "#5" with no dates, venues or descriptions.
3. **No brand story.** There is no About page, history or team, so visitors cannot learn who Paya is or what makes it different.
4. **No real menu page.** The menu tile links to an anchor on the Pop-ups page, and the Signatures section is only a heading and one line.
5. **Confusing ordering.** "Order Now" leads to an anchor on the Contact page instead of a clear ordering flow.
6. **Thin merch section.** The copy mentions beans, mugs and merch, but only three shirts are shown.
7. **Accessibility issue.** The viewport tag disables pinch-to-zoom on phones (`user-scalable=0`).
8. **Not a SPA.** It is a WordPress/WooCommerce site, so every click reloads the page.
9. **Limited branch details.** Branches show hours only, with no addresses, map links or contact numbers.

---

## 4. What this redesign adds

- A full landing page covering who Paya is, what it serves, branches, events, merch and a call to action
- A real menu with category filters and search
- A branch finder with a city filter, hours table and map directions
- Events with upcoming/past and type filters, plus a pop-up booking section
- A merch shop page with filters, search and buying steps
- An About page with the brand story, values and team
- A validated contact form, an FAQ and a clear Order page
- A custom 404 page
- Zoom-friendly, keyboard-friendly, mobile-first layout

---

## 5. Routes

| Route | Page | What it shows |
|---|---|---|
| `/` | Home | Hero, quick links, signature drinks, story and stats, branches, events, merch, call to action |
| `/menu` | Menu | Menu items with category tabs and search |
| `/branches` | Branches | Branch cards, city filter, opening hours table |
| `/events` | Events | Upcoming/past events, type filter, pop-up booking pitch |
| `/merch` | Merch | Products with category tabs, search and buying steps |
| `/about` | About | Who we are, story chapters, values, founders and crew |
| `/contact` | Contact | Contact form (`?topic=general\|popup\|merch\|feedback`), contact details, FAQ |
| `/order` | Order | Pickup, delivery options, order steps, pickup branches |
| `*` | Not Found | 404 page with a link home |

Navigation never reloads the page. It uses React Router.

---

## 6. Tech stack

- React (latest), JavaScript only (no TypeScript)
- Vite
- React Router
- Bootstrap 5 **CSS classes only**
- Bootswatch (Sandstone theme)
- **No component libraries.** Every component (navbar, cards, buttons, tabs, accordion, forms) is custom-built.

---

## 7. Getting started

### Requirements

- Node.js **20.19 or newer** (check with `node -v`)
- Git

### Windows (PowerShell or Command Prompt)

```powershell
git clone <repository-url>
cd paya-st-coffee
npm install
npm run dev
```

If PowerShell says "running scripts is disabled", run this once, then try again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

### Mac (Terminal)

```bash
git clone <repository-url>
cd paya-st-coffee
npm install
npm run dev
```

Open the address printed in the terminal (usually http://localhost:5173).

### Other commands

```bash
npm run build     # production build in /dist
npm run preview   # preview the production build
```

### Troubleshooting

- **Port already in use:** Vite moves to the next port. Use the address it prints.
- **Install problems:** delete the `node_modules` folder and `package-lock.json`, then run `npm install` again.
- **Project inside OneDrive is slow:** move it to a plain folder such as `C:\dev`.

---

## 8. Project structure

```
src/
  components/
    layout/    Navbar, Footer, Layout, ScrollToTop
    ui/        AppButton, BrandMark, EmptyState, FilterTabs, PageHeader, PlaceholderArt, SearchBox, SectionHeading
    cards/     MenuItemCard, BranchCard, EventCard, MerchCard, TeamMemberCard, ValueCard
    forms/     FormField, ContactForm
    sections/  HeroSection, QuickLinkTiles, StatsRow, CtaBanner, FaqAccordion
  pages/       HomePage, MenuPage, BranchesPage, EventsPage, MerchPage, AboutPage, ContactPage, OrderPage, NotFoundPage
  data/        All dummy data (see below) aux
  hooks/       usePageTitle
  utils/       formatters, artTones
  styles/      custom.css (brand colours and small helpers)
```

### Reusability

- `FilterTabs`, `SearchBox`, `EmptyState`, `SectionHeading`, `PageHeader` and `CtaBanner` are shared across pages.
- Each content type (menu, branch, event, merch, team, value) has one card component used on several pages.
- Data lives in `src/data`, so components stay free of hard-coded content.

### Dummy data and naming conventions

- Files: `camelCase.js`, for example `menuItems.js`.
- Exported arrays and object keys: `camelCase`, for example `priceInPhp`, `categoryId`.
- Component files: `PascalCase.jsx`.
- Ids: `kebab-case` strings, for example `sea-salt-latte`.
- Prices, events, crew, contact details and descriptions are **sample data** created for this project. Branch names and opening hours follow the live site.

### Assets

Illustrations are inline SVG (`PlaceholderArt`), so the site has no broken image links. Photos can be added by placing files in `src/assets` and importing them into the relevant card components. Credit any photo source (for example Unsplash or Pexels).

---

## 9. Git workflow

- Work was committed per screen and per component on the `dev` branch.
- `dev` was merged into `main` through a pull request.
- Commit messages follow the pattern `feat:`, `fix:`, `chore:` and `docs:`.