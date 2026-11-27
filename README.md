# Kripa Kadel — portfolio

A hand-built static site. No framework, no build step, no dependencies. Open
the files, edit them, upload them. Every page loads in well under a second
because there is almost nothing to load.

---

## Run it locally

```bash
python3 serve.py
```

Then open <http://127.0.0.1:4321>. Stop it with `Ctrl+C`.

(You can double-click `index.html` too, and it will work — but use the server
when you can, so paths behave exactly as they will once the site is live.)

---

## The one file you edit

**`assets/js/content.js`.**

Every word, project, service, link and image path on the site comes from that
one file. The HTML pages are empty shells that read from it. You should not
need to touch HTML or CSS to keep the site current.

Anything wrapped in `[SQUARE BRACKETS]` is a placeholder. It renders on the
page in orange with a dotted underline so you can see at a glance what is
still unfinished, and the **Draft** badge in the bottom-right corner counts
them and lists exactly which keys they live under. Click it.

When you have replaced them all, set the last line of `content.js` to:

```js
draftMode: false,
```

and the badge disappears.

---

## How the page is put together

The homepage sections, in order, and the `content.js` key that fills each one:

| Section | Key | Notes |
|---|---|---|
| Hero | `hero` | The word in `*asterisks*` gets the hover wobble. Keep it to one word. |
| Selected works | `workIntro`, `projects` | A centred heading, then cards: the first project is a full-width banner, the rest sit two to a row. Each card shows the project's `cover` image (2400 × 900 for the first, 1600 × 1000 for the others), or a placeholder until one is set. |
| Email design | `email` | A horizontal gallery, not case studies. Add/remove items freely. |
| Services | `services` | Two only — Product Design and Email Design. |
| Working process | `process` | Five steps. The staircase indent is styled for up to five. |
| About | `about` | |
| Contact | `contact`, `socials` | |

**Positioning:** product designer first, email second. That ordering is
deliberate — the three case studies carry the credibility and the email
gallery is a supporting capability, so keep the email section light and
resist giving individual emails their own case-study pages.

### Case study structure

Each project page renders in this order, and each part is optional except
the hero: Overview → The challenge → My role → Process → Key design
decisions → Final UI → Outcome → What I learned → next project.

Two fields control how much narrative a case study carries:

- `decisions[]` — the **Key design decisions** block: 3–4 points, each one
  sentence of reasoning plus a screen. This is the part people actually
  read. Delete the array and the block disappears.
- `solution` — a single closing paragraph. Left empty on all three, because
  the decisions block says the same thing better. Fill it in if you want it
  back.

`process[]` and `decisions[]` share the same shape and the same styling, so
whatever you learn about one applies to the other.

---

## Adding images

Drop files into `assets/img/work/` and put the path in `content.js`:

```js
thumb: { src: 'assets/img/work/my-app-thumb.png', kind: 'mobile', alt: 'Checkout screen' },
```

Until `src` has a value, the site draws a labelled placeholder frame telling
you the filename it is expecting and the size to export at. Nothing ever
appears broken.

`kind` controls the mockup the image is dropped into:

| `kind`   | Renders as              | Export at   |
|----------|-------------------------|-------------|
| `mobile` | Phone with bezel + notch| 1170 × 2532 |
| `web`    | Browser window          | 2560 × 1600 |
| `desktop`| Desktop monitor on a stand | 2560 × 1600 |
| `email`  | Email client preview    | 1200 × 1600 |
| `wide`   | Plain 16:10 panel       | 2400 × 1500 |
| `detail` | Plain 4:3 crop          | 1600 × 1200 |

Always write real `alt` text — it is read aloud by screen readers and it is
one of the few things search engines can actually read about an image.

Export PNG for UI screenshots (crisp text), JPEG for photographs. Keep files
under ~400KB each. The whole site is currently about 26KB gzipped plus a
39KB portrait, so images are the only thing that can ever make it slow.

---

## Adding a fourth project

1. Copy any object in the `projects` array in `content.js` and edit it. Give
   it a new `slug`, e.g. `'harbour'`.
2. Duplicate the folder `work/siknekura/` and rename it to match the slug:
   `work/harbour/`.
3. Open `work/harbour/index.html` and change one attribute:
   `data-project="harbour"`.
4. While you're in there, update the `<title>` and the two `<meta>`
   description lines at the top so link previews are right.
5. Add the new URL to `sitemap.xml`.

That's it. The homepage picks it up automatically, and the "next project"
link at the foot of each case study rewires itself.

---

## Before you launch

- [ ] Replace every `[placeholder]` (the Draft badge lists them)
- [ ] **Confirm the contact email.** It is currently `kreepakadel@gmail.com`. If
      you want a custom address on your own domain, change `contact.email` in
      `content.js` — it is used by the contact link, the nav button and the
      mobile menu.
- [ ] Add your real LinkedIn / Dribbble / Behance URLs in `socials`
- [ ] Put your CV at `assets/kripa-kadel-cv.pdf` (or change the path)
- [ ] Set `site.url` in `content.js` to your live domain
- [ ] Find and replace `REPLACE-WITH-YOUR-DOMAIN.com` in `robots.txt` and
      `sitemap.xml`
- [ ] Uncomment the `canonical` and `og:url` lines in `index.html` and set
      them to your domain
- [ ] Set `draftMode: false`
- [ ] Re-check the site on a real phone, not just a resized browser window

### The social preview card

`assets/img/og.png` is what appears when someone pastes your link into
LinkedIn, Slack or iMessage. It's already made. To change it, edit
`assets/img/og.svg` and re-render:

```bash
sips -s format png assets/img/og.svg --out assets/img/og.png
```

---

## Deploying

It is a folder of static files, so almost anything will host it free:

- **Netlify** — drag the folder onto <https://app.netlify.com/drop>
- **Vercel** — `vercel` in this directory, or connect a Git repo
- **Cloudflare Pages / GitHub Pages** — point at this folder, no build command

There is no build step. Whatever you upload is what runs.

Exclude `_source/`, `.claude/`, `serve.py` and this README when you upload —
nothing on the live site depends on them, and `_source/` holds your
full-resolution originals which would otherwise be downloaded by nobody and
paid for by you. `.gitignore` already excludes `_source/` and `.claude/`.

`_source/` is **not** tracked by Git, so back those originals up somewhere
else — they are the only full-resolution copies in this folder.

---

## The design system

If you want to change the look, almost everything lives in
`assets/css/tokens.css`.

**Colour**

| Token | Value | Notes |
|---|---|---|
| `--paper` | `#F5F3EF` | warm off-white, never pure white |
| `--ink` | `#12100E` | warm near-black, never pure black |
| `--signal` | `#FF4A17` | 3.04:1 on paper — **large text and UI only** |
| `--signal-deep` | `#C43A0F` | 4.79:1 on paper — use for small accent text |
| `--muted` | `#6B6459` | 5.27:1 on paper — passes AA for body text |

Those ratios are why there are two oranges. If you pick a new accent, check it
at <https://webaim.org/resources/contrastchecker/> before committing: body
text needs 4.5:1, large text and borders need 3:1.

**Type** — Manrope is the primary face: every heading and title. Archivo is
the secondary face: body text, labels, navigation and buttons. Instrument
Serif is kept for the hero headline and the italic accents (index numerals,
the photo caption), since Manrope has no italic. Caveat is used only for the
hero's handwritten "making stuff make sense" note.

**Motion** — 180ms for hovers and presses, 320ms for small shifts, 620ms for
scroll reveals, all on the same easing curve. Everything is disabled under
`prefers-reduced-motion`.

**Sections that sit on dark** get `class="on-dark"`, which flips the colour
tokens. Components don't need to know which surface they're on.

---

## File map

```
index.html                 homepage shell
work/project-*/index.html  case-study shells (data-project picks the content)
assets/
  js/content.js            ← everything you edit
  js/app.js                renders the pages, handles interactions
  css/tokens.css           colour, type, spacing, motion values
  css/base.css             reset, typography, layout primitives
  css/app.css              components and sections
  img/                     portrait, social card, your work
favicon.svg  robots.txt  sitemap.xml
_source/                   your original full-res photos — not deployed
serve.py                   local preview server
```

---

## Notes on how it's built

- **No tracking, no cookies, no consent banner.** Nothing is loaded from a
  third party except the two fonts from Google Fonts.
- **The portrait** is a 1-bit halftone PNG — 39KB, down from the 2.5MB
  original. It's also used as a CSS mask in the About section so the
  misregistered print effect can be tinted without a second image.
- **Page transitions** use the browser's native View Transitions API. Browsers
  that don't support it just navigate normally.
- **If JavaScript fails**, scroll reveals have a three-second fail-safe that
  shows everything rather than leaving the page blank.
