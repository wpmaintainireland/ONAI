# ONAI.ie SEO and Content Plan (for this repo)

Drafted 2 Dec 2026 from the earlier plan in `ONAI.md`, checked against the current [index.html](index.html).
Rule: no statistic, client, price or result goes live unless it can be verified. Unverified items are marked ⚠️.

## Where the site is today

Verified in the repo:

| Item | State |
|---|---|
| Stack | One hand-coded `index.html`, plus `robots.txt`, `sitemap.xml` and `assets/` |
| Pages | Homepage only. The sitemap lists one URL |
| Blog / RSS | None |
| Main CTA | `index.html:520` links to `https://onai.ie/book`, which the earlier plan reports as a 404 ⚠️ re-test it live |
| Placeholders | Live and indexable (`robots` is `index, follow`) |
| Schema | Organization, WebSite, Service, FAQPage. No LocalBusiness |
| Social links | LinkedIn only (`index.html:33`, `:544`) |

Placeholders found:
- `★★★★★` rating (`:274`)
- "Trusted by [N] businesses" and Client A to E (`:289-291`)
- `[X]%`, `[X]x`, `[X] hrs` metrics (`:305-307`)
- `[Price]/mo` twice (`:427`, `:440`)
- Result cards with `[X]` and `£[X]` (`:463-473`)

## Phase 0: Fix before publishing anything (Week 1, about 2 hours)

1. [ ] Fix the broken CTA at `index.html:520`. Point it to the real booking page, or to `#book`.
2. [ ] Remove or replace every placeholder listed above. Hide the section until real data exists. Delete the `★★★★★` line.
3. [ ] Change `£[X]` to `€`. This is an `en-IE` site.
4. [ ] Soften "Save 10+ hours a week" in the H1 (`:275`) unless there is a client result to back it.
5. [ ] Add Facebook, Instagram (@onaiireland) and Google Business Profile to the footer and to `sameAs`.
6. [ ] Add `LocalBusiness` schema using the Kenmare address and phone already in the footer (`:534`). Keep name, address and phone identical on the Google Business Profile.
7. [ ] Replace the demo video box with a real call recording, when one exists.
8. [ ] Bump `<lastmod>` in `sitemap.xml` after each change.

## Phase 1: Questions only you can answer ⚠️

1. Is the primary goal booked calls, traffic or authority?
2. ~~Is the UK in scope?~~ Decided: Ireland only. The homepage and the schema (`IE`) now agree.
3. Which sectors come first? Examples: hospitality, clinics, trades, estate agents, professional services.
4. Which CRMs and calendars have you actually integrated? Blog posts can only name confirmed tools.
5. Do you have real assets? Think demo video, client results, testimonials or real prices.
6. Which chat channels are supported: website, Instagram, Facebook, WhatsApp?
7. What author name goes on blog posts?
8. Is `onai-site` pushed to GitHub, and does Cloudflare deploy by Git or by direct upload? (The repo has an `origin/main` remote ref.)

## Phase 2: Site structure (Weeks 2-3)

New pages, each targeting one keyword cluster:

| Page | Target | Needs |
|---|---|---|
| `/ai-voice-agents/` | ai receptionist ireland, ai call answering | Nothing extra |
| `/ai-chat-agents/` | ai chatbot for website ireland | ⚠️ Confirm channels |
| `/workflow-automation/` | business process automation ireland | Nothing extra |
| `/kerry/` | ai automation kerry, kenmare, killarney | Local details |
| `/pricing/` | ai receptionist cost | ⚠️ Real prices |
| `/blog/` + `/blog/rss.xml` | All clusters | Phase 3 setup |

Add 2 or 3 industry pages once sectors are confirmed.

**Blog tooling: Eleventy.** It can pass `index.html` through untouched and build only the blog, sitemap and RSS around it. Astro would mean restructuring the homepage.

Set up once:
- [ ] Push the repo to GitHub and connect it to Cloudflare Pages. Every pull request then gets a preview URL.
- [ ] Reuse the homepage CSS, header and footer for blog pages.
- [ ] Auto-generate `/blog/`, `/blog/<slug>/`, `sitemap.xml` (with `lastmod`) and `/blog/rss.xml` on every build.
- [ ] Add `<link rel="alternate" type="application/rss+xml">` to every page head.
- [ ] Add a custom 404 page and consistent trailing slashes.
- [ ] Submit the sitemap in Google Search Console.

Each post page gets:
- canonical URL, meta title and description
- Open Graph and Twitter tags
- `BlogPosting` and `BreadcrumbList` schema, plus `FAQPage` when the post has an FAQ
- author byline and published and updated dates

## Phase 3: Content (Weeks 4-12, about 2 posts a week)

**P1 (publish first):**
1. How Much Are Missed Calls Costing Your Business? (a formula with illustrative numbers only)
2. Custom AI Agent or Off-the-Shelf AI Receptionist: Which Do You Need?
3. Do You Own Your AI Agent? 7 Lock-In Questions to Ask Before You Sign
4. Using AI to Answer Business Calls in Ireland: GDPR and the EU AI Act in Plain English. ⚠️ Check the legal facts against the DPC and the AI Act text, and say "not legal advice".
5. Grow Digital Voucher: Can It Help Fund an AI Agent? Gov.ie says up to €5,000 at 50% funding. Confirm the current terms with LEO Kerry.
6. AI Call Answering and Booking for Kerry Businesses

**P2:** admin tasks to automate first, Zapier vs Make vs custom, "is automation worth it" (5 signs it isn't), voice agent booking into a calendar, after-hours answering, AI vs virtual receptionist vs answering service, chat agent vs chatbot, Instagram and Facebook replies ⚠️, discovery call prep, CRM integration ⚠️, Kerry hospitality ⚠️.

**P3 (only if the sector is confirmed):** dental and physio clinics, trades in Munster, estate agents.

**Why these topics.** Voice-agent pages are crowded (ai-receptionist.ie, heyjodie, the trades sites). ONAI's openings are:
- ownership and no lock-in
- an honest "custom vs off-the-shelf" comparison
- workflow automation
- the Grow Digital Voucher
- Kerry tourism
- "when automation isn't worth it"

⚠️ Search volumes are unverified. Check them in Search Console, Semrush or Ahrefs (Ireland) before committing.

**Post template**
- H1 has the primary keyword. The intro answers the question in 2-3 sentences.
- Sections follow real buyer questions.
- One "How ONAI does this" section, using only real offerings.
- FAQ with 3-5 questions.
- CTA: "Book a free 30-minute call", linking to the working booking URL.
- Links: 1 pillar page, 2 related posts and the booking page.
- Meta title 60 characters or fewer, description 155 or fewer, slug equal to the primary keyword.
- Length: 1,400-2,200 words, Irish/UK English.

**Workflow per post:** brief, then Markdown draft with `draft: true`, then Cloudflare preview, then QC and your approval, then `draft: false` and merge.

## Phase 4: Social from RSS

Captions are drafted in `ONAI.md` section 6 for posts 1, 2 and 4. Rules:
- They go out only after the blog URL exists.
- Graphics are branded typography only (navy `#051D43`, cyan `#00C3E7`, square logo). No stock people and no AI-generated images.
- The Blotato structure is in `ONAI.md` section 8. Nothing is scheduled without your explicit go-ahead.
- ⚠️ Still needed: Blotato API key, account IDs and a hosted media URL for each graphic.

## QC checklist (every post)

- [ ] Only real ONAI services are mentioned: voice agents, chat agents, workflow automation, Starter and Pro, the free 30-minute call
- [ ] Every number is sourced or labelled "illustrative"
- [ ] No placeholder stats, clients, testimonials, prices or ratings
- [ ] Only confirmed integrations are named
- [ ] Primary keyword is in the H1, first 100 words, slug and meta title
- [ ] The CTA link works
- [ ] Visuals are real brand assets only

## Timeline

| Week | Work |
|---|---|
| 1 | Phase 0 fixes. Answer the Phase 1 questions. |
| 2-3 | Service pages, `/kerry/`, blog setup with Eleventy, sitemap, RSS and Cloudflare previews. Check the Google Business Profile category, services and URL. |
| 4-5 | Publish P1 posts 1-3. |
| 6-7 | Publish P1 posts 4-6. |
| 8-12 | P2 posts. Review Search Console and re-prioritise. |
