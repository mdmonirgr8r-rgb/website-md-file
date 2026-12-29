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
2. Press **Select element** (or `Alt+Shift+W`, or right-click and choose **What is this called?**), then click what you like. The bar on the page switches to its container or the whole section. **Exit** or `Esc` stops it.
3. Watch its motion in the panel: it plays, and six pictures show it from start to end. Press **Open and test it**: the original and the code run side by side, and Whatsit measures how alike they are at six moments. Did an AI tool write the code? Paste its answer on the same page. You get a verdict and a message with what to fix.
4. Pick a format, then copy it or download the file.
5. Press **Save** and choose a folder.

To rebuild a whole page, use **Build a page like this** at the top of the Style tab. It gives you one prompt with every section and its motion in order, or all sections copied into one page you can open and download.

| Tool | What it is for |
|---|---|
| **Select element** | Takes a component, its container or a whole section, with its code, styles and motion |
| **Video on the page** | Takes the video file itself, tells what happens in it second by second (cuts, slides, zooms, colours), and writes code that plays it. Your AI tool gets the same story and a storyboard with 12 pictures |
| **Test page** | Runs the original and the code side by side, compares them, and shows errors, missing movement and how alike they look. Takes the HTML answer of any AI tool too |
| **Film of the page** | Films a part that code draws live, such as a 3D scene, standing still, while scrolling or while the page loads. You can download it as a video or as a storyboard |
| **Focus point** | Reads one exact pixel: its colour and every layer under it. It does not select a component |
| **Record motion** | Measures an element while you hover, click or scroll. Nothing is recorded until you press Start. You can pause, go on, stop, then save or discard it |
| **Full page** | One picture of the whole page |
| **Search motion** | Finds an animation by name, look or behaviour, on this page and in the list of known motions, then links to searches on other sites |

## What you get

| | |
|---|---|
| **Names** | Over 150 parts, gradients, effects, image treatments and animations, each with its other names, a search term and the reason it was chosen |
| **Icons** | The exact name and library for 44,785 icons from Lucide, Tabler, Phosphor, Material, Font Awesome, Simple Icons and others |
| **Whole style** | `DESIGN.md`, a prompt, a style guide and a palette (HEX, RGB, HSL). CSS and SCSS variables, component styles, Tailwind v3 and v4, JSON tokens. Starters for React, Next.js and plain HTML. Files for Figma variables, Tokens Studio, Webflow, Framer, WordPress, Shopify and Wix, each with the steps to import it |
| **Design pack** | One zip with `tokens/`, `components/`, `animations/`, `assets/`, `screenshots/`, `DESIGN.md` and `README.md` |
| **A whole page** | One prompt for all sections with their motion, or `index.html` with every section as HTML and React |
| **A single part** | AI prompt, HTML, React, Webflow, Framer, Shopify, WordPress, Wix or Figma |
| **An animation** | A preview that plays the real element, with pause, replay, reset and a slider. Start, middle and end in pictures and in words. A test page and a line that says how to tell it works. Links to live examples of the same motion and the same kind of section. What sets it off, its timing, easing and distance, and how sure Whatsit is. CSS, JavaScript, React, Framer Motion, GSAP, a full HTML page, five site builders and an AI prompt |
| **Library** | Websites, sections, components, animations, My Motion Recordings and design systems. Folders, notes, search, rename, zip downloads, backup and restore |

`DESIGN.md` follows [Google's open format](https://github.com/google-labs-code/design.md) and is checked with Google's own linter.

## Limits

- Whatsit cannot turn a video into live HTML by itself. You get the file, and a prompt with a storyboard for an AI tool. A video belongs to its owner, so use your own before you publish. Videos over 40 MB, and ones that cannot be read, are filmed from the page instead.
- The comparison looks at colours by place and at movement. It does not read words or judge taste, so look at both sides too.
- Canvas, WebGL and Lottie content is not copied, because code draws it and that code belongs to the site. You get its film, a storyboard, a prompt, and a moving colour field in the same colours as a starting point.
- Smooth film needs one click on the Whatsit icon on that page, because Chrome only allows it after that. Without it, the film has about two pictures a second. The click counts until you leave the site.
- A motion is marked **Read from the site**, **Measured**, **Partly inferred** or **Standard version**. Only the first is the site's own value.
- When an element is too large to copy, the preview plays on a picture of it. When it is hidden, a plain shape shows the values. The panel says which one you see.
- A recording measures the element on every frame, but Chrome allows only about two pictures a second.
- Figma imports the variables file without a plugin: colours, sizes, fonts, durations and numbers. Text styles, shadows and gradients need the Tokens Studio file and its plugin.
- The live examples are links picked by hand. The rest are searches on other sites, and Whatsit does not check what those return.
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

`tabCapture` is used only to film the part you selected. The film stays in your browser.

The test page runs pasted code in a sealed frame without access to the extension. If that code loads something from the internet, such as a font or a script, your browser fetches it.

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
