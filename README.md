# Teams-In — owner guide

Website: **https://jlt67x.com** · Hosted free on GitHub Pages · Domain on Cloudflare

---

## ➕ Add a game or teaching tool

1. Name the page with a prefix — the prefix picks the tab:

   | Prefix | Tab | Example |
   |---|---|---|
   | `com1` | Arcade Games | `com1space-race.html` |
   | `com2` | Board Games | `com2backgammon.html` |
   | `com3` | Teaching Tools | `com3fractions.html` |

2. Add a **512 × 512 PNG icon with the same name**: `com1space-race.png`
3. Upload both files (drag them into the repo → **Commit changes**). The game appears on the site within a minute or two. Then add its URL to `sitemap.xml` and add it to the matching category page (`arcade/index.html`, `board-games/index.html`, or `teaching-tools/index.html`) so search engines and visitors can discover it.

### Make it look great (recommended)
Open **`games.js`**, copy one block, change the file name to match yours exactly, and edit the text:

```js
  "com1space-race.html": {
    title: "Space Race", genre: "Action", added: "2026-12-10",
    desc: "One short sentence for the card.",
    about: "A paragraph explaining the game — shown under the game and read by Google.",
    howto: ["Step one.", "Step two.", "Step three."],
    controls: "Arrow keys · Space to jump"
  },
```

Optional fields: `learn` (teaching tools), `age: "16+"`, `featured: true` (big banner), `pick: 1` (Top Picks order).
Real descriptions matter — they help Google show your games and help AdSense approval.

### Also recommended for new game pages
Every game page should have a unique title, meta description, canonical URL, social preview metadata and relevant structured data. Use the existing game pages as examples. At minimum, add these lines in the `<head>` (change the words):

```html
<meta name="description" content="One or two sentences about the game.">
<link rel="canonical" href="https://jlt67x.com/com1space-race.html">
<link rel="icon" href="favicon.png" sizes="48x48" type="image/png">
<script src="teamsin.js" defer></script>
```

`teamsin.js` shows a small "More free games on Teams-In" link when someone opens the game directly from Google.

---

## 🔎 Search visibility checklist

* Keep each page's `<title>`, meta description and canonical URL unique and accurate.
* Keep `robots.txt` and `sitemap.xml` at the repository root.
* Add new games to the matching category landing page and sitemap.
* Give games and tools useful original descriptions in `games.js`; avoid keyword stuffing.
* Keep important content and links in the initial HTML so crawlers can discover them without running the site's interactive JavaScript.
* Check indexing and search performance in Google Search Console.

## 📱 Add an Android app
Open **`apps.html`** → ✏️ → paste a block **above** the line `⬆ Paste the next app here`:

```html
    <li data-category="Games" data-icon="PASTE-ICON-ADDRESS=s512">
      <a href="PASTE-GOOGLE-PLAY-LINK">App name</a>
      <p>One sentence about the app.</p>
    </li>
```
Icon address: on the Play Store page, right-click the icon → **Copy image address**, then change the end to `=s512`.

---

## 💰 Ads (Google AdSense)
* Auto ads run from the code in the `<head>` of `index.html` — nothing else needed.
* Optional fixed ad boxes: create **Display ad units** in AdSense and paste each unit's number into `ADS_CONFIG.slots` near the top of the script in `index.html`. Boxes without a number stay hidden.
* `ads.txt` and `app-ads.txt` must stay in the repo.

## 📊 Visitor statistics (optional, free)
Create a Google Analytics 4 property for jlt67x.com and paste its Measurement ID (`G-…`) into `ANALYTICS_ID` in `index.html`.

## 🔎 Google Search
Add the site in **Google Search Console** (search.google.com/search-console) and submit `https://jlt67x.com/sitemap.xml`.

---

## 🗂️ What each file does

| File | Purpose | Edit? |
|---|---|---|
| `index.html` | Home page | Rarely (ads/analytics IDs) |
| `games.js` | Game titles, descriptions, how-to-play | ✅ Yes |
| `apps.html` | Your Google Play apps | ✅ Yes |
| `com1/2/3….html` + `.png` | Games, tools and icons | ✅ Add/replace |
| `about.html`, `privacy.html`, `terms.html`, `contact.html` | Info and legal pages | Only if things change |
| `404.html` | "Page not found" page | No |
| `teamsin.js` | Back-link on game pages | No |
| `stockfish.js` | Chess engine (GPLv3) used by `com2Chess.html` | No |
| `sw.js`, `manifest.webmanifest`, `icon-*.png`, `favicon.png`, `apple-touch-icon.png` | Install-as-app + offline | No |
| `og-image.png` | Picture shown when the site is shared | Optional |
| `sitemap.xml`, `robots.txt` | Help search engines discover public pages | Update sitemap when adding or removing pages |
| `arcade/`, `board-games/`, `teaching-tools/`, `android-apps/` | Search-friendly category landing pages | Update when adding content |
| `.nojekyll`, `.gitignore`, `.well-known/security.txt`, `CNAME`, `ads.txt`, `app-ads.txt` | Settings | No |

### Submit your sitemap
In [Google Search Console](https://search.google.com/search-console/), verify the `jlt67x.com` Domain property and submit `https://jlt67x.com/sitemap.xml`. Request indexing for the homepage and important new pages after publishing. Google decides when pages are crawled and indexed; submission does not guarantee immediate inclusion.

## 🔒 Security checklist
* Two-factor sign-in (2FA) on GitHub, Cloudflare and the Gmail account linked to GitHub.
* Repo **Settings → Pages**: custom domain `jlt67x.com`, **Enforce HTTPS** ticked.
* Profile **Settings → Pages → Add a domain** to verify `jlt67x.com` (stops domain takeover).
* Cloudflare: keep **Registrar Lock** on.
* Only upload games you made or have checked — game pages run as part of the site.
* Never put passwords or API keys in any file here — everything in this repo is public.
