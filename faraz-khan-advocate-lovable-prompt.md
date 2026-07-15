# LOVABLE BUILD PROMPT — "Faraz Khan, Advocate" (FRK Legals)

Copy everything below into Lovable as your build prompt.

---

## 0. PROJECT BRIEF (context for the AI builder — do not skip)

Build a premium, editorial, five-page website for **Faraz Khan**, a practising Advocate-on-Record–style litigator appearing before the **Supreme Court of India**, specialising in **constitutional law, criminal trials, PILs, money laundering, prevention-of-corruption, and white-collar crime matters.**

This is NOT a generic "law firm SaaS template." The design language should feel like it belongs inside an actual Indian courtroom: the gravity of a judgment order, the precision of a cause-list, the restraint of old legal stationery — rendered with modern web polish (smooth motion, responsive grid, crisp type).

Tone: **formal, composed, authoritative.** No emoji, no playful copy, no rounded "friendly SaaS" UI patterns (no bubbly pill buttons, no bright gradients, no cartoon icons).

---

## 1. DESIGN TOKENS

### Color palette (black & white base, one restrained metal accent)
| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0A0A0A` | Primary background (dark sections), primary text on light |
| `--paper` | `#FAF9F6` | Primary light background — warm off-white, like legal bond paper |
| `--charcoal` | `#1C1C1C` | Body text on paper |
| `--slate` | `#6B6B66` | Secondary/muted text, captions |
| `--hairline` | `#D8D6CF` | Border/rule color on paper |
| `--hairline-dark` | `#2E2E2C` | Border/rule color on ink |
| `--brass` | `#A8925B` | Single accent — emblem, active nav underline, hover states, seal motif. Use sparingly, never as a fill color for large areas. |

No other hues. If in doubt, remove color rather than add it.

### Typography
- **Display / headline face:** `Fraunces` (Google Fonts) — a serif with legal/editorial weight, set at 72–96 (semibold, optical size "9pt" variant for large sizes, italic used only for pull-quotes/case verdicts).
- **Body face:** `Source Serif 4` (Google Fonts) — for long-form paragraphs (About, brand story, mission/vision) to keep the reading experience feeling like a printed brief.
- **UI / label / nav face:** `IBM Plex Sans` — for navigation, buttons, form labels, section eyebrows.
- **Citation / data face:** `IBM Plex Mono` — reserved exclusively for case citation numbers, docket references, dates, and the contact phone number. This is the signature typographic device — it makes case names read like real court citations.

Type scale example:
- H1 (hero): 88px / Fraunces SemiBold / -0.01em tracking / 1.02 line-height
- H2 (section): 44px / Fraunces Medium
- Eyebrow label: 12px / IBM Plex Sans / uppercase / 0.18em tracking / brass or slate
- Body: 18px / Source Serif 4 / 1.7 line-height
- Citation mono: 14px / IBM Plex Mono / 0.02em tracking

### Signature element — "The Letterhead"
The recurring visual motif across the site is the header block of an Indian court order:
```
┌──────────────────────────────────────────┐
│   ══════════════════════════════════     │
│              [emblem mark]                │
│        IN THE SUPREME COURT OF INDIA      │
│   ══════════════════════════════════     │
└──────────────────────────────────────────┘
```
A slim double hairline rule (2px + 1px, 4px gap) frames key moments: the hero, the start of the Case Results section, and the footer. The emblem is a minimal custom SVG line-mark (a balanced scale rendered in single-weight strokes, NOT a stock clipart gavel) in brass, used at max 48px, never as a decorative background pattern.

Case entries throughout the site are styled like cause-list rows: a monospace citation on the left, the matter description on the right, a thin rule beneath — this is the one place the "numbered/structured" device is justified, because real court citations are inherently sequential/reference-numbered.

---

## 2. GLOBAL LAYOUT

### Navigation (sticky, transparent-over-hero → solid on scroll)
- Left: wordmark "FARAZ KHAN" (Fraunces, letter-spaced, small caps) with "ADVOCATE" in IBM Plex Sans 11px tracked beneath it.
- Center/right links: Home · About · Practice Areas · Case Results · Contact
- Right-most: a bordered outline button "Consult Now" (brass border, transparent fill, fills solid brass-to-ink on hover) that opens the WhatsApp chat with a pre-filled message, and/or scrolls to Contact.
- On scroll past 80px: nav background transitions from transparent to `--paper` (or `--ink` on dark pages) with a 1px hairline bottom border, animated over 300ms ease.
- Mobile: collapses to a minimal line-icon menu (three thin horizontal rules, not a rounded hamburger), full-screen overlay menu in `--ink` with large Fraunces links, staggered fade-up entrance (60ms stagger).

### Footer (every page)
Styled like the closing block of a judgment — double hairline rule, emblem centered, then three columns: Practice Areas (links), Contact (phone, WhatsApp, location line "New Delhi, India"), and a closing line in italic Fraunces: *"Every matter deserves a fair hearing."* Bottom bar: © 2026 Faraz Khan, Advocate. All Rights Reserved. — set in IBM Plex Mono 12px, slate.

### Motion language
- Page load: letterhead rule draws itself in (width 0 → 100%, 700ms ease-out) before the hero headline fades/slides up 16px. One orchestrated sequence, not scattered.
- Scroll reveals: sections fade up 24px with 0.6s ease, staggered by 80ms per child — used once per section, not on every single element (avoid the "everything jitters in" AI-generated feel).
- Hover on case rows: the row background tints to `--paper`/5% ink, the citation number underlines in brass, description shifts 4px right — a subtle "docket flip" feel.
- Respect `prefers-reduced-motion`: disable transform-based reveals, keep opacity fades only.
- Buttons: no bounce/scale gimmicks. A brass 1px border sweeps to a solid fill left-to-right on hover (250ms), text color inverts.

### Responsive
- Breakpoints: 1440 / 1024 / 768 / 390.
- Hero headline scales 88px → 56px → 40px → 32px.
- Case-result rows collapse from a two-column grid to stacked citation-above-description on mobile.
- Nav collapses at 1024px.

---

## 3. STOCK IMAGERY

Use **black-and-white or heavily desaturated** stock photography only (matches brand palette; convert any color source to grayscale via CSS `filter: grayscale(100%) contrast(1.05)`).

Source images from Unsplash using descriptive query URLs, e.g.:
- Hero background (subtle, low-opacity, behind letterhead): `https://source.unsplash.com/1600x900/?courthouse,columns,architecture`
- About portrait placeholder (until real photo supplied): `https://source.unsplash.com/800x1000/?lawyer,portrait,professional,monochrome`
- Practice Areas card backgrounds: `https://source.unsplash.com/600x400/?law,books,library`, `?courtroom`, `?justice,scales`, `?documents,contract`
- Case Results section divider image: `https://source.unsplash.com/1600x500/?marble,texture,dark`

Note in the build: **replace the About-page portrait placeholder with Faraz Khan's actual photograph as soon as it's supplied** — flag this clearly with a code comment / TODO so it isn't shipped with a stock stand-in.

All images get a subtle grayscale + slight vignette treatment so nothing pulls color attention away from the brass accent.

---

## 4. SITE MAP (5 pages)

1. **Home**
2. **About** (Faraz Khan — background, mission, vision)
3. **Practice Areas** (constitutional law, criminal trials, PIL, money laundering / PMLA, prevention of corruption, white-collar crime)
4. **Case Results** (notable matters)
5. **Contact**

---

## 5. PAGE-BY-PAGE CONTENT & LAYOUT

### PAGE 1 — HOME

**Hero (full viewport height)**
- Background: `--ink`, faint grayscale architectural photo at ~8% opacity behind everything.
- Letterhead rule draws in, top-center.
- Eyebrow (IBM Plex Sans, brass, tracked): `SUPREME COURT OF INDIA · PRACTISING ADVOCATE`
- H1 (Fraunces, paper-white): **Faraz Khan, Advocate**
- Sub-headline (Source Serif 4, italic, slate/paper-70%): **FRK Legals — considered counsel in constitutional and criminal matters.**
- Two CTAs: "Consult Now" (solid brass fill) → opens WhatsApp (`https://wa.me/919958637824`) with pre-filled text "Hello, I would like to schedule a consultation."; "View Case Results" (outline) → scrolls/links to page 4.
- Bottom of hero: a thin ticking strip of 3–4 mini citations in mono type, slowly auto-scrolling left (marquee, pausable on hover) — e.g. `STATE v. ABBAS` · `FARAZ KHAN v. SI MANOJ TOMAR` · `KHALIL v. ELECTRICITY BOARD` — this previews the Case Results page.

**Section: Introduction band**
- Eyebrow: `SINCE 2020`
- Two-column: left short intro paragraph, right a pull-stat block (no fake numbers — use only what's grounded: "Practising since 2020", "Constitutional & Criminal Matters", "Multiple PILs — Relief Secured"). Set as three stacked mono-labelled rows, not circular icon badges.

**Section: Practice Areas preview**
- Eyebrow: `AREAS OF PRACTICE`
- H2: Considered representation across constitutional and criminal law
- Grid of 6 cards (2 rows × 3, stacks to 1 column on mobile): Constitutional Law, Criminal Trials, Public Interest Litigation, Money Laundering (PMLA), Prevention of Corruption, White-Collar Crime. Each card: thin hairline border, brass-line top accent on hover, short one-line description, "View Practice Areas →" link at page end.

**Section: Featured matters**
- 3 case rows pulled from Case Results (see page 4), styled as the docket rows, each linking to full page.

**Section: Mission strip**
- Full-width `--ink` band, centered italic Fraunces line: *"To give legal relief — considered, constitutional, and complete."*

**Section: CTA before footer**
- "Discuss your matter in confidence." + Consult Now button + phone number in mono type.

---

### PAGE 2 — ABOUT

**Header block:** Letterhead motif, eyebrow `ABOUT COUNSEL`, H1: **Faraz Khan**

**Layout:** two-column — left sticky portrait (grayscale stock placeholder per §3, swap for real photo), right scrolling content:

- **Background** (Source Serif 4 body copy, cleaned up from intake):
  "Faraz Khan is a practising Advocate before the Supreme Court of India, working since 2020 across constitutional law and criminal trials. His practice spans a wide range of matters — from criminal defence in serious offences to constitutional writs brought against public authorities — with particular depth in cases requiring sustained, detail-driven advocacy."

- **Areas of depth** (short paragraph): constitutional matters, criminal trials, Public Interest Litigations, and a further specialisation in money laundering (PMLA) cases, prevention of corruption matters, and white-collar crime.

- **Mission** (set as a large pull-quote in Fraunces italic): "To give legal relief."

- **Vision** (paragraph, Source Serif 4): "To continue building a constitutional and criminal law practice grounded in thorough preparation and considered argument — securing relief for clients across writ petitions, criminal trials, and public interest litigations, and extending that same rigour into complex financial crime, money laundering, and corruption matters."

- Closing line: small mono caption — `PRACTISING SINCE 2020 · SUPREME COURT OF INDIA`

---

### PAGE 3 — PRACTICE AREAS

Header block with eyebrow `PRACTICE AREAS`, H1: **Areas of Practice**

List format (not card-grid) — each practice area is a full-width row with a thin top hairline, styled like numbered heads of a legal opinion (justified here: these are the actual, ordered categories of the practice):

1. **Constitutional Law** — Writ petitions and constitutional matters brought against public and statutory authorities, including matters concerning municipal corporations and public utility boards.
2. **Criminal Trials** — Defence and trial representation across serious criminal matters, including offences under the Indian Penal Code and allied criminal statutes.
3. **Public Interest Litigation (PIL)** — Petitions brought in the public interest, including matters concerning public safety, civic order, and municipal accountability.
4. **Money Laundering (PMLA)** — Representation in matters under the Prevention of Money Laundering Act.
5. **Prevention of Corruption** — Matters under prevention of corruption statutes, including proceedings involving public officials.
6. **White-Collar Crime** — Representation in financial crime and corporate offence matters.

Each row gets a short supporting line + a small grayscale stock image (books/library/documents per area) aligned right, swapping sides alternately down the page for rhythm.

End-of-page CTA: "Discuss which of these applies to your matter" → Consult Now.

---

### PAGE 4 — CASE RESULTS

Header block, eyebrow `NOTABLE MATTERS`, H1: **Case Results**

Short intro line: "A selection of matters handled, presented here in the interest of transparency about the nature and range of practice." *(Include a small disclaimer line beneath, in slate italic: "Case outcomes depend on the facts and circumstances of each matter; past results do not guarantee future outcomes.")*

Then the **cause-list table** — the site's signature component. Each row:
- Left (mono, brass on hover): citation, e.g. `STATE v. ABBAS`
- Right: one clean, neutral-toned line of context (no sensational language), e.g. for the acid attack matter, phrase it factually and respectfully: "Criminal trial matter."
- Far right (mono, slate): a category tag: `CRIMINAL` / `CONSTITUTIONAL` / `PIL`

Rows to include (cleaned up, factual, non-sensational phrasing):

| Citation | Category | Note |
|---|---|---|
| State v. Abbas | Criminal | Criminal trial matter |
| State v. Juyal Siddiqui | Criminal | Criminal trial matter |
| State v. Arif & Others | Criminal | Criminal trial matter (dacoity) |
| Faraz Khan v. SI Manoj Tomar | Constitutional | Writ matter |
| Khalil v. Electricity Board | Constitutional | Writ petition against statutory authority |
| Faraz Khan v. Municipal Corporation of Delhi | Constitutional / PIL | Matter concerning stray cattle management |
| Faraz Khan v. Municipal Corporation of Delhi | Constitutional / PIL | Matter concerning illegal animal-skin processing |
| Various Public Interest Litigations | PIL | Multiple PILs — relief secured |

*(Note in the build: keep phrasing neutral and dignified — avoid graphic detail on the acid-attack matter; a one-line factual tag is sufficient and more professional than descriptive elaboration.)*

Closing strip: "Money laundering, prevention of corruption, and white-collar crime matters handled are held in confidence and are not listed publicly." — this explains the gap tastefully and adds credibility.

---

### PAGE 5 — CONTACT

Header block, eyebrow `GET IN TOUCH`, H1: **Contact**

Two-column layout:
- **Left:** Contact details set in generous type —
  - Phone / WhatsApp: `+91 99586 37824` (mono type, click-to-call on mobile, click-to-WhatsApp on desktop)
  - Availability line: "For consultations, please call or message on WhatsApp."
  - Location line: "New Delhi, India" (no exact address given — keep general)
- **Right:** A simple, elegant contact form — Name, Phone/Email, Subject (dropdown mirroring practice areas), Message. Submit button styled as the brass-fill CTA. On submit: a confirmation state styled like a filed acknowledgment — "Your query has been received. Counsel will respond shortly." (no fake "ticket number" theatrics).

Below the form: the letterhead motif repeats one final time, closing the site visually the way it opened.

---

## 6. TECHNICAL NOTES FOR LOVABLE

- Stack: React + Tailwind CSS + Framer Motion for scroll/hover animations.
- Fonts: import `Fraunces`, `Source Serif 4`, `IBM Plex Sans`, `IBM Plex Mono` from Google Fonts.
- Use CSS variables for the token palette in §1 so theme stays centralized.
- WhatsApp CTA: `https://wa.me/919958637824?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20consultation.`
- Keep all copy in a single `content.ts`/`content.js` config object so text is easy to edit later without touching layout components.
- Ensure visible keyboard focus states (brass outline) on all interactive elements — no removed focus rings.
- Build mobile-first; test the cause-list table collapse and the marquee strip on narrow viewports specifically.
- Do not use rounded pill buttons, bright gradients, emoji, or stock "hero illustration" cartoons anywhere — this breaks the legal-editorial tone.
