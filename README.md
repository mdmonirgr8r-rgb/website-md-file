# Whatsit

A Chrome extension that tells you what things on a website are called, then lets you take them with you.

Point at a card, a gradient, an icon or an animation. Whatsit gives you its name, the other names people use for it, a plain explanation, and code you can paste into your own site. Save anything to a folder and it stays there with its link, its preview and its code, so you never have to go back and look for it again.

It runs entirely in your browser. There is no account, no server and no API key.

## Install

1. Download this repository, or unzip the release file.
2. Open `chrome://extensions` and switch on **Developer mode** (top right).
3. Press **Load unpacked** and choose the `dist` folder.
4. Pin Whatsit to the toolbar.

You need Chrome 120 or newer. Chrome does not allow any extension to run on its own pages, on the Chrome Web Store, or inside PDFs.

## Use it

1. Open any website and click the Whatsit icon. A panel opens beside the page and reads its style.
2. Press **Point at anything** (or `Alt+Shift+W`, or right-click and choose **What is this called?**), then click what you like. The arrow keys move to the box around it or inside it.
3. Pick where it is going and copy.
4. Press **Save** and choose a folder.

If an animation is hidden inside the site's own JavaScript, press **Record motion**, click the thing and make it move. Whatsit watches it and works out the name, the length and the easing.

## What you get

| | |
|---|---|
| **Names** | 149 parts, gradients, effects, image treatments and animations, each with its other names, a search term and the reason it was chosen |
| **Icons** | The exact name and library for 44,785 icons from Lucide, Tabler, Phosphor, Material, Font Awesome, Simple Icons and others |
| **Whole style** | `DESIGN.md`, Tailwind v4, CSS variables, design tokens (JSON) or a prompt |
| **A single part** | AI prompt, HTML, React, Webflow, Framer, Shopify, WordPress, Wix or Figma |
| **An animation** | AI prompt, CSS, GSAP, React, Webflow, Framer, Shopify, WordPress or Wix, with the real timing where it can be read |
| **Library** | Folders, notes, tags, search, a live preview at desktop and phone width, backup and restore |

`DESIGN.md` follows [Google's open format](https://github.com/google-labs-code/design.md) and is checked with Google's own linter.

## Limits

- Canvas, WebGL, Lottie and video content is not copied. You get the box around it.
- Hover and scroll motion travels with a copied part. Click behaviour does not: a menu, tab or slider arrives in the state you saw it in.
- Licensed fonts are never copied. Whatsit names the font and puts the closest free Google font in its place.
- Webflow: the code goes in a Code Embed, which needs a paid plan and holds 50,000 characters. It does not turn into native Webflow elements.
- Figma: you get layers with text, boxes and pictures, without motion.
- A name is a best guess from what the page shows. When the evidence is thin the panel says "Most likely called".

## Use it fairly

A style, a layout idea or an easing curve is generally free to learn from. The code, pictures, logos and words of a site usually belong to its owner. Whatsit replaces words and pictures with neutral ones unless you ask it to keep them. Before you publish something you took from a paid template or another company's site, make it your own or get permission. This is general information, not legal advice.

## Develop

```bash
npm install
```

```bash
npm run build
```

```bash
npm test
```

The browser tests (`npm run test:e2e`) load the built extension in Chromium and need Playwright. `npm run data` rebuilds the icon, colour and font lists in `src/data`.

| Folder | What is in it |
|---|---|
| `src/page` | Runs inside the website: naming, reading styles, copying parts, recording motion |
| `src/shared` | Names, colours, easing, and the writers for each platform |
| `src/panel`, `src/library`, `src/ui` | The side panel, the library page, and what they share |
| `src/preview` | The sealed page that runs copied code |
| `dist` | The built extension |

The research behind the product is in [docs/research.md](docs/research.md).

## The download page

`site/` holds the page. `npm run site` builds it into `public/` and packs `dist/` into `whatsit.zip`, so run `npm run build` first when the extension has changed. Vercel does the same on every push to `main`.
