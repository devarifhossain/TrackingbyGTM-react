# Tracking by GTM — Content Brief (read before editing)

This site is being rebranded from a generic "Agency" HTML template into a real business
website for **Tracking by GTM**, a Google Tag Manager / analytics measurement agency.
Every visible string must be rewritten. No template placeholder text may remain.

## Brand

- **Name:** Tracking by GTM (always this exact spelling; package version 1.0.0)
- **Tagline:** Measurement you can trust.
- **What we do:** We plan, build and maintain Google Tag Manager, GA4 and server-side
  tracking for ecommerce brands, SaaS companies and lead-generation teams. We audit,
  implement, QA and document measurement stacks, then hand them over cleanly.
- **Audience:** Heads of Growth, marketing directors, performance marketers, CTOs and
  in-house developers at companies doing $2M–$200M revenue.
- **Tone:** Calm, specific, senior. Short sentences. No hype, no "world-class",
  no exclamation marks, no emoji. British/neutral spelling is fine ("optimise",
  "analyse") but be consistent within a file.
- **Core promise:** clean data, honest attribution, no black boxes.

## Canonical facts (use these everywhere, do not invent different ones)

Contact:
- Phone: `+1 (800) 555-0199`
- Email: `office.tbgtm@gmail.com` (this is the ONLY email to use)
- Address: `Motijhil, Dhaka 1000, Bangladesh`
- Hours: `Sun–Thu, 10:00–18:00 GMT+6`

Numbers:
- 8 years in analytics
- 240+ implementations shipped
- 35 platforms integrated
- 18 markets served
- 98% client retention

Services (this is the menu; reuse these names):
1. Google Tag Manager Implementation
2. GA4 Setup & Migration
3. Server-Side Tracking
4. Conversion Tracking & Attribution
5. Ecommerce Tracking
6. Consent Mode v2 & Privacy
7. Analytics Audits & QA

Case studies (use these client names):
- **Nordic Home** — ecommerce, 12 markets, GA4 migration + server-side
- **Fieldstone** — B2B SaaS, lead attribution from first touch to closed-won
- **Verde Retail** — retail, Meta CAPI + consent-aware delivery
- **Northline Travel** — travel, booking funnel instrumentation
- **Bright Clinic** — healthcare, privacy-first conversion tracking
- **Atlas Financial** — fintech, warehouse-first reporting in BigQuery

Team (names + roles):
- Arif Hossain — Founder & Lead Measurement Consultant
- Maya Chen — GTM & Server-Side Specialist
- Daniel Okafor — Analytics Engineer
- Priya Raman — Conversion Tracking Lead
- Jonas Weber — Data Privacy & Consent Strategist
- Elena Rossi — Reporting & Looker Studio Lead
- Samir Patel — Front-End & Data Layer Developer
- Chloe Dubois — Client Success Manager

Blog authors: Maya Chen, Daniel Okafor, Priya Raman, Arif Hossain.

Testimonial people (already used on the homepage): Sarah Lindqvist (Nordic Home),
Alicia Gomez (Verde Retail), Tom Whitaker (Northline Travel), Marcus Bell (Fieldstone).

Blog post ideas you may reuse:
- "Why your GA4 conversions never match your CRM"
- "Server-side tagging: a practical setup guide"
- "Consent Mode v2 without losing your data"
- "The data layer events every Shopify store should track"
- "How to audit a GTM container in 30 minutes"
- "Attribution is broken. Here is what to measure instead."

Prices (if a page shows pricing): Tracking Audit from $1,500; implementation projects
$4,500–$18,000; ongoing support retainers from $1,200/month.

## Hard rules

1. **Only change human-visible text** — headings, paragraphs, list items, button labels,
   link labels, placeholders, alt text, page titles passed as props (`motherMenu`,
   `activeMenu`), and small pieces of copy in data arrays.
2. **Do not change** class names, JSX structure, imports, component names, CSS, images,
   routing paths, or `Link to` targets unless a `#` link has an obvious real page
   (then point it at that page). Never invent new routes.
3. Keep the **approximate length** of the original text so the layout does not break.
   A two-line heading stays a two-line heading; a long paragraph stays long.
4. Replace **all** of these template leftovers, wherever they appear:
   `Lorem Ipsum`, `DexignZone`, `Agency`, `Agency.software`, `info@example.com`,
   `001 1234 6789`, `Marmora Road`, `Mr. Jone Deo`, `Jone`, `Jone Deo`, `John`,
   `Web Design`, `Web Development`, `Mobile Applications`, `Internet marketing`,
   `Wordpress`, `Vist Site`, `Title Come Here`, `Image Title Come Here`,
   `Enter Your Name`, `Your Email Id`.
5. No false claims: don't promise guaranteed rankings or revenue. Use the canonical
   numbers above. Prefer "helps", "designed to", "typically".
6. Files may use CRLF line endings. Use the `edit` tool for surgical changes; it
   preserves line endings. Do not rewrite whole files unless the file is tiny.
7. Do **not** run `npm start`, `npm run build`, installs, or git commands.
8. Do **not** touch: `src/markup/Layout/*`, `src/App.js`, `src/markup/Markup.js`,
   `src/css/*`, `public/*`, `package.json`, or any `src/markup/Element/*` file that is
   not explicitly assigned to you.
9. When finished, grep your own files for: `Lorem`, `DexignZone`, `Agency`,
   `info@example.com`, `Jone`, `Title Come Here`. All should return nothing.

## Style reference

Read `src/markup/Pages/Homepage1.js`, `src/markup/Element/HomeOwlSlider.js`,
`src/markup/Element/HomeTab.js` and `src/markup/Element/TestimonialCarousel.js` to see
the finished voice and density. Match it.

## Output

Reply with a short report: files changed, any copy you were unsure about, and anything
you deliberately left untouched.
