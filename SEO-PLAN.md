# ONAI.ie SEO and Content Plan (for this repo)

Started 2 Dec 2026. Updated 9 Dec 2026 to merge in the full SEO & Content Plan (Draft v1), checked against the current [index.html](index.html).

**Status:** Draft. Waiting on Pierce to confirm the business context in section 1. Nothing has been published to the site or to Blotato.

**Rule used throughout:** no statistic, client, price or result goes live unless it can be verified. Unverified items are marked ⚠️.

**Corrections made while merging (checked in the repo on 9 Dec):**
- Plans are **Essentials** (€99/mo + €250 setup), **Growth** (€249/mo + €495 setup) and **Pro** (€449/mo + €795 setup), plus €0.40 per extra call. The draft's "Starter and Pro" wording is out of date.
- The discovery call is **30 minutes** on the site (`index.html:7`, `:282`, `:553`). The draft said 20 in places. Use 30 everywhere unless the site changes.
- The repo already holds the 9 Dec version of the page (title, "Trusted by 50+", Cal.com embed), so audit item 13 is now mostly about connecting Cloudflare Pages to Git.

---

## 1. Business context

| Item | What we know | Status |
|---|---|---|
| Business name | ONAI (company no. 790941) | Verified on site footer |
| Website | https://onai.ie | Verified |
| Industry / niche | AI automation agency (AI agents for SMEs) | Verified |
| Services | Voice AI agents (24/7 call answering, qualifying, booking into calendar). Chat agents (website and social messages). Workflow automation (CRM, spreadsheets, inboxes). Plans: Essentials, Growth, Pro. CTA: free 30-minute discovery call via Cal.com | Verified |
| Target audience | Small and mid-sized businesses losing leads to missed calls, slow replies and manual admin | Inferred from copy. ⚠️ Target sectors need confirming |
| Geography | Based in Kenmare, Co. Kerry. Schema says `areaServed: IE`. Copy says "Ireland & Worldwide" | ⚠️ Decided earlier: Ireland only. The copy needs to match (see audit item 7) |
| Primary goal | Likely leads (booked discovery calls) | ⚠️ Pierce to confirm |
| CMS / platform | Hand-coded static one-page site on Cloudflare (`wrangler.jsonc`). No blog, no RSS. Sitemap lists only the homepage | Verified |
| Social platforms | Instagram (@onaiireland), Facebook, Google Business Profile and LinkedIn are live (confirmed by Pierce, 2 Dec). The site links only LinkedIn | ⚠️ Confirm the LinkedIn URL is ONAI's own page |
| Brand voice | Plain, honest, no-hype, Irish/UK English ("tell you honestly if it is not worth it") | Inferred. ⚠️ Pierce to confirm |
| Brand assets | Navy `#051D43`, cyan `#00C3E7`, soft `#F5F4FF`. Logos: `/assets/onai-logo-landscape-light-transparent-1920x768.png`, `/assets/onai-logo-square-light-transparent-1080x1080.png`, `og-image.png` | Verified |

### Open questions for Pierce ⚠️

1. Primary goal: booked calls, traffic or authority?
2. Blog host is decided: a static blog at `onai.ie/blog` on Cloudflare (section 4). Still to confirm: does Cloudflare deploy by Git (Pages) or by direct upload? (The repo has an `origin/main` remote.)
3. Are the Instagram and Facebook accounts connected to Blotato?
4. Are the Blotato API key and account IDs ready?
5. Which sectors come first? Examples: hospitality, clinics, trades, estate agents, professional services.
6. Do you have real assets: photos, a demo video or call recording, client results, testimonials?
7. Which CRMs and calendars have you actually integrated? Blog posts can only name confirmed tools.
8. Which chat channels are supported: website, Instagram, Facebook, WhatsApp?
9. What author name goes on blog posts?
10. ~~Is the UK in scope?~~ Decided: Ireland only.

---

## 2. Site SEO audit (live onai.ie, 9 Dec 2026)

The new single page fixed the biggest problems from the 2 Dec scan:
- The booking link works (inline Cal.com calendar).
- Real prices are published.
- The `[X]` placeholders are gone.
- Testimonials are labelled as WP Maintain Ireland reviews.

The remaining gains are in targeting, schema and a few Cloudflare settings.

### 2.1 Fixes, in priority order

| # | Priority | Issue | Fix |
|---|---|---|---|
| 1 | High | Title and H1 target no search term. "AI Agents That Automate Back-Office Work" and "Automate back-office tasks, Save hours every day" don't mention call answering, AI receptionist or Ireland, which is what the pricing sells (all plans are priced on calls) | Title: `AI Receptionist & Call Answering for Irish Businesses \| ONAI` (58 chars). H1: "AI agents that answer your calls and take the admin off your plate". Fix the stray capital in "Save" |
| 2 | High | Meta description doesn't mention price or place | "AI agents that answer every call 24/7, book appointments and automate admin for Irish businesses. From €99 a month. Book a free 30-minute call." (about 150 chars) |
| 3 | High | Unsupported claims: "Trusted by 50+ businesses", ★★★★★, "100% of calls answered", "8x more appointments", "10 hrs saved". The logo strip includes WP Maintain clients (e.g. The Code Lab), which could read as ONAI clients | Keep only what you can back up. Label the logos like the reviews ("Clients across our group"), or make stats conditional ("up to") and link a case study. Protects trust and avoids consumer-protection issues on misleading claims |
| 4 | High | `www.onai.ie` doesn't resolve (no DNS record) | Cloudflare DNS: add a proxied `www` record. Redirect Rule: `www.onai.ie/*` → `https://onai.ie/$1` (301) |
| 5 | High | Schema out of date. `sameAs` lists only LinkedIn. No LocalBusiness with Kenmare address and phone. No prices. FAQ answer to "How much does it cost?" is vague | Update JSON-LD (draft in 2.2). Change the FAQ answer to "Plans start at €99 a month plus a one-off €250 setup..." in both the visible FAQ and the schema |
| 6 | Medium | Footer links only LinkedIn | Add Facebook, Instagram and Google Business Profile |
| 7 | Medium | Mixed geography: copy says "Ireland and Worldwide", schema says `IE`, all prices in euro | Lead with Ireland. Mention Worldwide once at most |
| 8 | Medium | 60-second hero video autoplays with no poster, captions or transcript. Search engines can't read it and it may slow first paint on mobile | Add a WebP poster, a `.vtt` captions track, and a short transcript under it. Add `VideoObject` schema. Keep under ~5 MB or use Cloudflare Stream |
| 9 | Medium | One page (~990 words) can't rank for many topics | Add plain HTML pages: `/ai-voice-agents/`, `/ai-chat-agents/`, `/workflow-automation/`, `/kerry/`, `/blog/`. Each has its own title, H1, FAQ and a link to `#book`. Pricing can stay on the homepage |
| 10 | Low | Sitemap stale: `lastmod` is 2026-12-01, `/privacy` and `/terms` missing | Update `lastmod` on every change, add every new page. Submit in Google Search Console and Bing Webmaster Tools |
| 11 | Low | Cal.com embed loads on page load (large third-party script) | Load it only when `#book` scrolls into view or a "Book" button is clicked |
| 12 | Low | Missing tags: `og:locale` (`en_IE`), `twitter:title`, `twitter:description`, `og:image:alt` | Add to the head |
| 13 | Process | Deploys may not go through Git | Connect Cloudflare Pages to the GitHub repo so every change is reviewed in a pull request before going live |

### 2.2 Updated JSON-LD (replace the Organization block)

```json
{
  "@type": ["Organization", "ProfessionalService"],
  "@id": "https://onai.ie/#org",
  "name": "ONAI",
  "url": "https://onai.ie/",
  "logo": "https://onai.ie/assets/onai-logo-square-light-transparent-1080x1080.png",
  "image": "https://onai.ie/assets/og-image.png",
  "email": "hello@onai.ie",
  "telephone": "+353870082832",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Mountain Lodge, Railway Road",
    "addressLocality": "Kenmare",
    "addressRegion": "Co. Kerry",
    "postalCode": "V93 AK54",
    "addressCountry": "IE"
  },
  "areaServed": "IE",
  "priceRange": "€99–€449 per month",
  "hasMap": "https://maps.app.goo.gl/z86kaiUdfiVssNDU8",
  "sameAs": [
    "https://www.linkedin.com/company/onai",
    "https://facebook.com/onaiireland",
    "https://instagram.com/onaiireland"
  ]
}
```

- Add one `Offer` per plan (Essentials, Growth, Pro) to the Service block. Example: Essentials, `price: 99`, `priceCurrency: EUR`, with a `UnitPriceSpecification` of `billingDuration: P1M`.
- Do **not** add `Review` or `AggregateRating` schema for the WP Maintain reviews. Google treats reviews a business publishes about itself as ineligible for stars.
- Keep name, address and phone identical on the Google Business Profile.

### 2.3 Cloudflare settings to check

- [ ] SSL/TLS: Always Use HTTPS on. HSTS on once `www` works.
- [ ] Speed: Brotli and HTTP/3 on (usually on by default).
- [ ] Caching: a Cache Rule giving `/assets/*` a long edge and browser TTL.
- [ ] Bots: in Security and AI Crawl Control, make sure Googlebot and Bingbot aren't challenged. Decide whether AI crawlers (GPTBot, ClaudeBot, PerplexityBot) may read the site so ONAI can appear in AI answers. `robots.txt` currently allows everything.
- [ ] Web Analytics is already on (Cloudflare beacon). Connect Google Search Console too, for search queries.

---

## 3. Research summary

### 3.1 Competitive landscape (Irish SERPs, Dec 2026)

**"AI receptionist Ireland" is saturated.** Specialist product sites with deep blogs dominate it:
- ai-receptionist.ie: industry pages (trades), city pages (Dublin), GDPR and Article 28 posts
- heyjodie.com/en-ie: a "Best AI receptionist Ireland 2026" comparison in euro
- callmeie.ie, airis.ie, callcatcher.ie, botbureau.ie, bluecollar.ie, staff-track.com/ie: trades-focused, roughly €49–€149/mo per their own pages
- Agencies: mellekis.com (Galway), yam.ie, elephantfly.ie, fusiontechnologies.ie, nexusflow.ie, thinkai.ie, aisolutionsireland.ie

**Kerry and hospitality have some coverage:** boringaiguy.com/locations/kerry, aimediaflow.net/ai-chatbot-kerry, digitalbridge.ie (Tralee), waterford-ai.ie/kerry, failte.pro (hotels and B&Bs), tenzing.ie (hospitality).

**Compliance is covered but crowded:** GDPR and AI Act posts from ai-receptionist.ie, callmeie.ie, mellekis.com, neu.ie, askandbook.app, vendors.ie.

### 3.2 Where ONAI can win (content gaps)

1. **Ownership and lock-in.** "You own the system, no lock-in" is a real differentiator. Most competitors sell rented SaaS minutes. Almost nobody writes owning-vs-renting buyer content.
2. **Custom agent vs off-the-shelf receptionist.** Competitors write "best AI receptionist" lists. Few explain when cheap off-the-shelf is enough and when custom pays off. Suits the "we'll tell you honestly" voice.
3. **Workflow automation for Irish SMEs.** Far less covered than voice. "What to automate first" content is thin and generic.
4. **Chat agents for Instagram and Facebook DMs.** Little Irish-specific content. ⚠️ Depends on which channels ONAI supports.
5. **Kerry tourism businesses (voice + chat + automation).** Local competitors are thin, templated location pages. A genuinely useful guide for Kenmare, Killarney and Kerry guesthouses, restaurants and activity providers would stand out, especially from a Kenmare business.
6. **Funding (Grow Digital Voucher).** Irish buyers search for it. Facts are verifiable on gov.ie. Few AI agencies explain it clearly.
7. **Honest "is it worth it" content.** No competitor publishes "when automation isn't worth it". Builds trust and matches the homepage promise.

### 3.3 Weak competitor pages to outdo

- Location pages (Kerry, Tralee): templated service lists with no local specifics, examples or FAQs.
- Agency guides ("AI automation in Ireland: complete guide"): broad, generic, no worked examples or cost logic.
- Trades pages: all the same "never miss a job" pitch. Other service sectors are barely covered.

### 3.4 Keyword clusters

⚠️ Search volumes and difficulty are **not verified**. Check in Google Search Console, Semrush or Ahrefs (Ireland database) before committing. Ranked by buyer intent and fit.

| Cluster | Example terms | Intent | Pillar page |
|---|---|---|---|
| A. AI voice agents / receptionist | ai receptionist ireland, ai call answering, ai phone answering service ireland, 24/7 call answering small business | Commercial / BOFU | `/ai-voice-agents/` |
| B. Missed calls problem | cost of missed calls, missed calls small business, after hours call answering | Problem-aware | Blog |
| C. Chat agents | ai chatbot for website ireland, instagram auto reply business, facebook message automation | Commercial | `/ai-chat-agents/` ⚠️ confirm channels |
| D. Workflow automation | business process automation ireland, automate admin small business, crm automation, zapier vs make | Info → commercial | `/workflow-automation/` |
| E. Buying decisions | ai receptionist cost, custom ai agent vs off the shelf, ai agency ireland | BOFU | Homepage `#pricing` + blog |
| F. Compliance | ai receptionist gdpr ireland, ai act disclosure phone, call recording ai ireland | Informational (trust) | Blog |
| G. Funding | grow digital voucher ai, leo digital grant | Commercial | Blog |
| H. Local | ai automation kerry, ai receptionist kerry, chatbot killarney / kenmare / tralee | BOFU local | `/kerry/` |
| I. Industry | ai booking assistant hotels ireland, ai receptionist dental clinic, ai for b&b | Commercial | Industry pages ⚠️ need sectors |

---

## 4. Content generation plan (static blog on Cloudflare)

The blog is a static section at `onai.ie/blog`, hosted on Cloudflare. Wix and Arvow are not used. Posts are Markdown files. A small build step turns them into HTML pages, the blog index, `sitemap.xml` and the RSS feed.

### 4.1 Site setup (one-off)

- [ ] Connect the GitHub repo to Cloudflare Pages. Every push builds and deploys. Every pull request gets a preview URL.
- [ ] Add **Eleventy**. It passes `index.html` through untouched and builds only the blog around it. (Astro would mean restructuring the homepage.)
- [ ] Reuse the homepage CSS, header and footer so blog pages look identical.
- [ ] Auto-generate on every build:
  - `/blog/` index, newest first, with categories matching the clusters (Voice agents, Chat agents, Automation, Compliance and funding, Kerry)
  - `/blog/<slug>/` for each post
  - `/sitemap.xml` with every page and post and `lastmod` dates. Reference it in `robots.txt`
  - `/blog/rss.xml` (RSS 2.0, Eleventy's official RSS plugin). Each item: title, link, guid, pubDate, description, featured image
- [ ] Add `<link rel="alternate" type="application/rss+xml">` to every page head.
- [ ] Custom 404 page and consistent trailing slashes.
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools.

Each post page includes:
- canonical URL, meta title and description
- Open Graph and Twitter tags
- `BlogPosting` and `BreadcrumbList` schema, plus `FAQPage` when the post has an FAQ
- author byline (⚠️ confirm name), published and updated dates

### 4.2 Post workflow

1. **Brief.** Keywords, intent, H1–H3 outline, internal links, CTA, facts with sources.
2. **Draft.** Markdown with front matter (below). Irish/UK English, 1,400–2,200 words, only sourced facts and real ONAI offerings.
3. **Preview.** Pull request with `draft: true`. Cloudflare Pages builds a preview link.
4. **QC and approval.** Checked against section 9. Pierce approves or comments.
5. **Publish.** Set `draft: false` and merge. Sitemap and RSS update in the same build.
6. **Social.** The new RSS item triggers caption drafts (section 6), graphics (section 7) and Blotato records (section 8). Nothing goes to Blotato without Pierce's sign-off.

Front matter (example values show the format only):

```yaml
---
title: "How Much Are Missed Calls Costing Your Business?"
description: "Meta description, 155 characters or fewer"
slug: cost-of-missed-calls
date: 2026-12-15
updated: 2026-12-15
category: Voice agents
primary_keyword: cost of missed calls
supporting_keywords: [missed calls small business, after-hours enquiries]
intent: problem-aware
pillar: /ai-voice-agents/
related: [custom-ai-agent-vs-ai-receptionist]
og_image: /assets/blog/cost-of-missed-calls.png
sources: [https://...]
draft: true
---
```

### 4.3 Article template (every post)

- H1 = title, primary keyword near the start.
- Intro of 2–3 sentences that answers the question directly (for featured snippets and AI answers).
- H2 sections built around real buyer questions. H3 for steps and examples.
- One "How ONAI does this" section, using only verified offerings (voice, chat, workflow; discovery → build → launch; you own the system).
- FAQ H2 with 3–5 questions, with `FAQPage` schema.
- CTA: "Book a free 30-minute call", linking to `https://onai.ie/#book`.
- Internal links: 1 pillar page + 2 related posts + the booking section.
- Meta title ≤ 60 characters, description ≤ 155, slug = primary keyword.

---

## 5. Prioritised blog titles and keywords

P1 = publish first (high intent, strong fit). P2 = next. P3 = only after sectors are confirmed.

| # | Pri | Title | Primary keyword | Supporting keywords | Intent | Notes |
|---|---|---|---|---|---|---|
| 1 | P1 | How Much Are Missed Calls Costing Your Business? A Simple Way to Work It Out | cost of missed calls | missed calls small business, missed call revenue, after-hours enquiries | Problem-aware → commercial | Formula-based, no invented stats |
| 2 | P1 | Custom AI Agent or Off-the-Shelf AI Receptionist: Which Does Your Business Need? | custom ai agent vs ai receptionist | ai receptionist ireland, ai voice agent, ai phone answering | Commercial | Honest comparison is the differentiator |
| 3 | P1 | Do You Own Your AI Agent? 7 Lock-In Questions to Ask Before You Sign | ai agent lock-in | ai agency contract, own your ai system, ai receptionist contract | BOFU | Backs up "You own the system" |
| 4 | P1 | Using AI to Answer Business Calls in Ireland: GDPR and the EU AI Act in Plain English | ai receptionist gdpr ireland | eu ai act disclosure, ai call recording ireland, data processing agreement | Informational (trust) | ⚠️ Check legal facts against the DPC and the AI Act text |
| 5 | P1 | Grow Digital Voucher: Can It Help Fund an AI Agent for Your Business? | grow digital voucher ai | leo digital grant, digital for business, ai grants ireland | Commercial | Gov.ie: up to €5,000 at 50%. ⚠️ Confirm current terms with LEO Kerry |
| 6 | P1 | AI Call Answering and Booking for Kerry Businesses | ai receptionist kerry | ai automation kerry, kenmare, killarney, tralee | BOFU local | Supports `/kerry/` |
| 7 | P2 | AI Booking Assistants for Guesthouses, B&Bs and Restaurants in Kerry | ai booking assistant hotels ireland | b&b booking automation, restaurant call answering, guest enquiries | Commercial | ⚠️ Confirm hospitality is a target sector |
| 8 | P2 | 7 Admin Tasks Small Businesses Should Automate First | automate admin small business | business process automation ireland, workflow automation | Info → commercial | Supports `/workflow-automation/` |
| 9 | P2 | Zapier, Make or a Custom Build? How to Choose the Right Way to Automate | zapier vs make vs custom | no-code automation, crm automation | Commercial | ⚠️ Name only tools ONAI uses |
| 10 | P2 | Is Automation Worth It for Your Business? 5 Signs It Isn't (Yet) | is automation worth it | when not to automate, ai roi small business | BOFU (trust) | Matches the homepage honesty promise |
| 11 | P2 | How an AI Voice Agent Books Appointments Straight Into Your Calendar | ai appointment booking | ai voice agent calendar, automated booking phone | Commercial | ⚠️ Name only confirmed calendars |
| 12 | P2 | Answering Every After-Hours Call Without Hiring Night Staff | after hours call answering | 24/7 call answering, out of hours answering service ireland | Commercial | |
| 13 | P2 | AI Receptionist, Virtual Receptionist or Answering Service: What's the Difference? | ai receptionist vs virtual receptionist | answering service ireland, call answering options | Commercial | |
| 14 | P2 | Website Chatbot vs AI Chat Agent: What a Small Business Actually Needs | ai chatbot for website | ai chat agent, lead qualification chatbot | Commercial | |
| 15 | P2 | How to Reply to Instagram and Facebook Messages Instantly Without Sounding Like a Bot | instagram auto reply for business | facebook message automation, dm automation | Commercial | ⚠️ Confirm channels |
| 16 | P2 | What Happens on an AI Discovery Call (and How to Prepare) | ai discovery call | ai automation consultation, ai agency process | BOFU | |
| 17 | P2 | Connecting an AI Agent to Your CRM: What to Check First | ai crm integration | crm automation small business | Commercial | ⚠️ Confirm CRMs |
| 18 | P3 | AI Receptionists for Dental and Physio Clinics in Ireland | ai receptionist dental clinic | clinic call answering, patient booking automation | Commercial | ⚠️ Only if a target sector |
| 19 | P3 | AI Call Answering for Trades in Munster | ai phone answering trades | missed calls tradesmen, plumber answering service | Commercial | Saturated, low priority |
| 20 | P3 | AI Agents for Estate Agents: Handling Viewing Requests Around the Clock | ai for estate agents ireland | viewing booking automation | Commercial | ⚠️ Only if a target sector |

### 5.1 Outlines for the first three posts to draft

**Post 1: How Much Are Missed Calls Costing Your Business? A Simple Way to Work It Out**
- H2 Why missed calls cost more than you think
  - H3 The calls you never hear about (voicemail drop-off explained, no invented percentages)
- H2 The missed-call formula
  - H3 Step 1: Count missed calls per week (phone log or carrier app)
  - H3 Step 2: Estimate how many would have booked
  - H3 Step 3: Multiply by your average job or booking value
  - H3 Worked example (clearly labelled illustrative numbers)
- H2 Where missed calls come from: on a job, after hours, lunch, busy season
- H2 Ways to fix it: voicemail, call forwarding, an answering service, an AI voice agent (honest pros and cons)
- H2 How ONAI's voice agents handle it (answers 24/7, qualifies, books into your calendar)
- H2 FAQ
- CTA: Book a free 30-minute call and we'll work out your number with you
- Internal links: `/ai-voice-agents/`, post 12, post 2

**Post 2: Custom AI Agent or Off-the-Shelf AI Receptionist: Which Does Your Business Need?**
- H2 The two options in one minute
- H2 When off-the-shelf is enough (simple message-taking, low call volume, standard hours)
- H2 When a custom agent pays off
  - H3 Your calls need qualifying, not just answering
  - H3 Bookings must go into your own calendar or CRM
  - H3 You want voice, chat and admin automation working together
- H2 Cost models compared: per-minute and seat pricing vs a fixed monthly plan (ONAI from €99/mo + €250 setup, now published)
- H2 Ownership and lock-in (link to post 3)
- H2 Questions to ask any provider
- H2 FAQ
- CTA: Free call. We'll tell you honestly if off-the-shelf is enough.
- Internal links: `/ai-voice-agents/`, post 3, post 13

**Post 4: Using AI to Answer Business Calls in Ireland: GDPR and the EU AI Act in Plain English**
- H2 Short answer: yes, but with rules
- H2 GDPR basics
  - H3 You are the controller, the provider is your processor
  - H3 You need a data processing agreement (GDPR Article 28)
  - H3 Call recording and transcripts: lawful basis and telling callers
- H2 The EU AI Act: telling callers they're speaking to AI (Article 50 transparency). ⚠️ Confirm the application date and any amendments against the official text before publishing
- H2 A practical compliance checklist
- H2 How ONAI sets up disclosure scripts and data handling. ⚠️ Pierce to confirm ONAI's practice
- H2 FAQ, plus a "this is not legal advice" note
- Sources: Data Protection Commission (dataprotection.ie), EUR-Lex AI Act Regulation (EU) 2024/1689, GDPR Art. 28

---

## 6. Social posts from RSS (drafts)

⚠️ No RSS feed yet. These captions go live only after each post is published and its URL exists. They use only verified ONAI facts. `[post URL]` markers are intentional: they're filled from the RSS item link at publish time, and a post can't be scheduled until they are.

### Post 1: Missed calls cost

**Instagram A**
> Every missed call has a price. Most owners never work it out.
>
> Here's the quick version 👇
> 📞 Missed calls per week
> ✖️ How many would have booked
> ✖️ Your average job value
> = What's walking out the door
>
> Run your own numbers. It only takes two minutes.
> Full walkthrough on the blog (link in bio).
>
> #SmallBusinessIreland #IrishBusiness #MissedCalls #AIAutomation #KerryBusiness

**Instagram B**
> On a job. Phone rings. You let it go.
>
> It happens to every busy business. The question is what it costs you.
> We put together a simple formula to work it out, with no guesswork and no scary made-up stats.
>
> How many calls do you think you missed last week? Tell us below 👇
>
> #SmallBusinessIreland #IrishBusiness #CustomerService #AIAutomation

**Facebook A**
> How much are missed calls really costing your business?
>
> Most owners know they miss calls. Very few have put a number on it. Here's a simple way:
> 1. Count your missed calls for a week
> 2. Estimate how many would have turned into bookings
> 3. Multiply by your average job value
>
> Our new guide walks through it step by step, plus the honest pros and cons of each fix. 👉 [post URL]

**Facebook B**
> Voicemail at 11pm on a Sunday isn't great for winning new customers.
>
> If you've ever wondered whether missed calls are worth fixing, this guide shows you how to work out your own number in a couple of minutes. 👉 [post URL]
>
> Want help running the numbers? Book a free 30-minute call. We'll tell you honestly if it's worth automating.

### Post 2: Custom vs off-the-shelf

**Instagram A**
> Off-the-shelf AI receptionist or a custom AI agent?
>
> ✅ Off-the-shelf can be enough if you just need messages taken.
> ✅ Custom makes sense when calls need qualifying, bookings go into your own calendar or CRM, and you want voice, chat and admin working together.
>
> Not sure which you are? Swipe through, then read the full guide (link in bio).
>
> #AIForBusiness #SmallBusinessIreland #AIReceptionist #Automation

**Instagram B**
> The cheapest option isn't always the wrong one.
>
> Our honest take on when a simple AI receptionist is all you need, and when it's worth going custom. 👇 Link in bio.
>
> #IrishBusiness #AIAutomation #SmallBusinessTips

**Facebook A**
> Thinking about an AI receptionist? Before you sign up, it's worth knowing the difference between an off-the-shelf tool and a custom AI agent.
>
> We break down when each one makes sense, how the pricing models differ, and what to ask any provider. 👉 [post URL]

**Facebook B**
> We'll say it plainly: not every business needs a custom AI agent.
>
> Here's how to tell which camp you're in, before you spend anything. 👉 [post URL]

### Post 4: GDPR and the AI Act

**Instagram A**
> Can you legally use AI to answer your business calls in Ireland?
>
> Yes, but there are rules:
> 🔒 GDPR still applies to every call
> 📝 You need a data processing agreement with your provider
> 🗣️ Callers should know they're talking to AI
>
> Our plain-English guide is on the blog (link in bio). It isn't legal advice, just a clear starting point.
>
> #GDPR #AIAct #SmallBusinessIreland #IrishBusiness

**Instagram B**
> "Is an AI receptionist GDPR-safe?"
>
> It's one of the first questions we get, so we wrote the answer down. Three things to check before you switch one on. 👇 Link in bio.
>
> #DataProtection #AIForBusiness #IrishBusiness

**Facebook A**
> Using AI to answer your business calls? Here's what GDPR and the EU AI Act mean for Irish businesses, in plain English: who's responsible for the data, what agreement you need, and how to tell callers they're speaking to AI. 👉 [post URL]

**Facebook B**
> Before you switch on an AI phone agent, run through this quick compliance checklist. It takes five minutes and saves a lot of headaches. 👉 [post URL]

---

## 7. Visual guidance

**Available:** landscape and square logos (transparent PNG), `og-image.png`, brand colours navy `#051D43`, cyan `#00C3E7`, soft `#F5F4FF`.
**Not available:** team, office or client photos, product screenshots, demo video. ⚠️ Until Pierce provides real photos, every post uses branded typographic graphics only. No stock people, no AI-generated images.

| Post | Instagram | Facebook | Content source |
|---|---|---|---|
| 1. Missed calls | 4-slide carousel, 1080×1350: (1) hook "What are missed calls costing you?" (2) the formula (3) a clearly labelled example (4) CTA + logo | Single 1200×630 image showing the formula | Formula from the blog post only |
| 2. Custom vs off-the-shelf | 3-slide carousel: two-column comparison, "When off-the-shelf is enough", "When custom pays off" | 1200×630 comparison card | Blog post content |
| 4. GDPR / AI Act | Single 1080×1350 checklist graphic, 3 items | 1200×630 checklist card | Blog post only, with "Not legal advice" footer |

**Design rules:**
- Navy background, white text, cyan highlights (matches the site CTA style)
- Square logo bottom-right on every slide
- System sans-serif font (matches the site)
- At least 28px text on mobile, no more than 25 words per slide
- Alt text taken from the slide copy
- No third-party logos. No claims or numbers that aren't in the blog post

---

## 8. Blotato publishing structure

Uses the Blotato v2 REST API: `POST https://backend.blotato.com/v2/posts`, header `blotato-api-key`.

**Not schedulable yet.** Each post needs:
- [ ] Instagram `accountId`
- [ ] Facebook `accountId` and `pageId` (from `GET /v2/users/me/accounts` and `/subaccounts`)
- [ ] Hosted `mediaUrls` for the finished graphics
- [ ] The live blog URL
- [ ] Pierce's approval

One record per caption:

```json
{
  "post": {
    "accountId": "<from Blotato accounts lookup>",
    "content": {
      "platform": "instagram",
      "text": "<final approved caption>",
      "mediaUrls": ["<hosted slide 1>", "<hosted slide 2>"]
    },
    "target": {
      "targetType": "instagram",
      "firstComment": "<blog URL>"
    }
  },
  "scheduledTime": "<ISO 8601, Europe/Dublin>"
}
```

For Facebook, use `platform`/`targetType` `"facebook"` and add `target.pageId`.

**Tracking sheet columns:** `post_id`, `blog_url`, `platform`, `variant` (A/B), `caption`, `media_urls`, `account_id`, `page_id`, `scheduled_time`, `status` (draft / approved / scheduled / published), `verified_by`.

**Gate:** a record moves to "approved" only when it has no placeholders, every fact is sourced in the blog post, the media is real brand assets, and Pierce has signed it off. Nothing goes to Blotato without Pierce's explicit go-ahead.

---

## 9. Quality-control checklist (every post)

- [ ] Mentions only real ONAI services: voice agents, chat agents, workflow automation, the Essentials, Growth and Pro plans, the free 30-minute call
- [ ] Every number has a cited source, or is clearly labelled as an illustrative example
- [ ] No placeholder stats, clients, testimonials, prices or ratings
- [ ] Names only integrations Pierce has confirmed
- [ ] Primary keyword in the H1, the first 100 words, the slug and the meta title
- [ ] Search intent matches the format (guide, comparison or checklist)
- [ ] Filler removed, and the intro answers the question directly
- [ ] CTA links to a working booking page
- [ ] Visuals use real brand assets only

---

## 10. Rollout timeline (proposed)

| Week | Work |
|---|---|
| 1 | Pierce confirms context (section 1). Homepage fixes 1–8 from section 2.1 (title, meta, claims, `www`, schema, footer, geography, video). Cloudflare checks (2.3). Confirm the Cloudflare deploy method |
| 2–3 | Service pages, `/kerry/`, `/blog/` and RSS. Eleventy, Cloudflare Pages previews, sitemap. Check the Google Business Profile category, services and URL. Connect Blotato |
| 4–5 | Publish P1 posts 1, 2, 3 (2 a week), with the social pipeline live |
| 6–7 | Publish P1 posts 4, 5, 6 |
| 8–12 | Publish P2 posts (2 a week). Review Search Console data and re-prioritise |
