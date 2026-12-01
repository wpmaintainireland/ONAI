# 🤖 ONAI Website

> **Automate the admin your team hates. Save 10+ hours a week.** ⏰

The marketing site for **[ONAI](https://onai.ie/)** 🇮🇪, a company that builds AI voice, chat and automation agents. They answer calls 📞, qualify leads 🎯 and book appointments 📅, so your team doesn't have to.

It's one HTML file. No framework, no build step, no `node_modules` black hole 🕳️.

---

## ✨ What's on the page

| 🧩 Section | 📝 What it does |
|---|---|
| 🦸 **Hero** | Big promise, demo video slot and a call to action |
| 🤝 **Social proof** | "Trusted by [N] businesses" logo strip |
| 📊 **Metrics** | The numbers that matter |
| 📵 **Compare** | Missed calls vs. an agent that always picks up |
| 🛠️ **Solutions** | How ONAI transforms your business |
| 🎁 **Benefits** | What you get |
| 🚀 **How it works** | Three simple steps to go live |
| 💶 **Pricing** | Two plans, no surprises |
| ⭐ **Stories** | Results from real clients |
| ❓ **FAQ** | CRM integrations, build time, cost and more |
| 📞 **Book** | Free 20-minute call |

---

## 🗂️ What's in the box

```
onai-site/
├── 📄 index.html     ← the whole site (HTML + CSS + JSON-LD)
├── 🗺️ sitemap.xml    ← tells search engines where to look
├── 🤖 robots.txt     ← "come on in, crawlers"
└── 🖼️ assets/        ← logos, favicons and the social share image
```

---

## 🏃 Run it locally

No install needed. Pick one:

```bash
# 🖱️ Easiest: open index.html in your browser

# 🐍 Or serve it with Python
python -m http.server 8000

# 🟢 Or with Node
npx serve .
```

Then visit **http://localhost:8000** 🎉

---

## 🔍 SEO and sharing

The site is set up to be found 🕵️:

- 🏷️ Title, description and canonical URL (`https://onai.ie/`)
- 📣 Open Graph and Twitter card tags, with `assets/og-image.png` as the preview image
- 🧠 JSON-LD structured data: `Organization`, `WebSite`, `Service` and `FAQPage`
- 🗺️ `sitemap.xml` and `robots.txt`
- 🌍 Language set to `en-IE`

---

## 🎨 Design notes

- 🌊 **Navy** `#051D43` is the brand color
- 💎 **Cyan** `#00C3E7` is for call-to-action buttons
- 🔤 System font stack, so there are no font downloads
- ♿ Skip link, focus outlines and labelled sections for accessibility
- 📱 Responsive layout using CSS grid and `clamp()`

All colors and sizes live in the `:root` block at the top of the `<style>` tag in `index.html`, so you can restyle in one place 🎛️.

---

## ✏️ Before you launch

Placeholders to swap out 🧹:

- [ ] Replace `[N]` in "Trusted by [N] businesses" with a real number
- [ ] Drop in the demo video where the gradient box sits
- [ ] Check the client stories and metrics are real and approved
- [ ] Bump `<lastmod>` in `sitemap.xml` when content changes

---

## 🚢 Deploying

It's a static site, so any static host works ☁️: Cloudflare Pages, Netlify, Vercel, GitHub Pages or plain old FTP. Point it at the repo root and you're live.

---

## 📬 Contact

Questions? 💌 **[hello@onai.ie](mailto:hello@onai.ie)**
Find ONAI on 💼 [LinkedIn](https://www.linkedin.com/company/onai)

---

<p align="center">Made with ☕, 🤖 and a healthy dislike of manual data entry.</p>
