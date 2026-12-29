# গবেষণা: Whatsit কেন এভাবে বানানো

তথ্য দেখা হয়েছে ডিসেম্বর ২০২৬-এ। দাম আর user সংখ্যা বদলাতে পারে, তাই সিদ্ধান্তের আগে লিংক খুলে মিলিয়ে নিন।

## এক কথায়

"যেকোনো সাইট থেকে DESIGN.md বের করো" এই বাজার ভিড়ে ভরা, আর বেশির ভাগ টুল ফ্রি। "এটার নাম কী?" প্রশ্নের উত্তর দেয় এমন টুল খুঁজে পাইনি। তাই Whatsit-এর মূল কাজ নাম বলা। কোড, style file আর library আসে তার পরে।

## ১. বাইরের গবেষণা

### বাজারে কারা আছে

| টুল | কী করে | সংখ্যা ও দাম | ফাঁক |
|---|---|---|---|
| [MiroMiro](https://miromiro.app/) | Section কপি (Tailwind, React, Vue, HTML), Elementor ও Bricks, DESIGN.md, animation tab, library | ২০,০০০+ user। Pro মাসে €12 বা বছরে €72, lifetime €99 (এখন €79) | জিনিসটার নাম কী, সেটা বলার দাবি করে না |
| [TypeUI DESIGN.md Extractor](https://chromewebstore.google.com/detail/designmd-style-extractor/ogpdnchdjiibhobphelbbkemnnemkfma) | পুরো সাইটের DESIGN.md | ৪০,০০০ user, ফ্রি | Section বা animation আলাদা করে নেওয়ার কথা লেখা নেই |
| [Hoverify](https://tryhoverify.com/) | CSS inspector, asset, colour | ২৬,০০০+ user। বছরে $26, lifetime $74 | নাম বলার কথা লেখা নেই |
| [CloneFlow](https://chromewebstore.google.com/detail/kgajffhnckomggppfflkilngojaijkpd) | HTML থেকে Webflow | ৫৪২ user | animation কপি হয় না |
| [CSS Pro](https://csspro.com/) | CSS দেখা ও বদলানো | দাম মেলানো হয়নি | নাম বলার কথা লেখা নেই |
| [Refero Styles](https://styles.refero.design/) | বাছাই করা ২,০০০+ style | website | শুধু তাদের বাছাই করা সাইট, আপনার দেখা সাইট না |

### প্ল্যাটফর্মগুলোর নিয়ম

- **DESIGN.md:** Google-এর খোলা format, এখনো alpha। [Spec](https://raw.githubusercontent.com/google-labs-code/design.md/main/docs/spec.md), [ঘোষণা](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)।
- **Webflow:** Code Embed-এ [৫০,০০০ অক্ষর](https://webflow.com/updates/increased-custom-code-character-limit) ধরে, আর [paid plan লাগে](https://help.webflow.com/hc/en-us/articles/33961332238611)। Native element হিসেবে paste করার format [কোথাও লেখা নেই](https://discourse.webflow.com/t/where-to-find-the-details-on-webflow-xscpdata-type/286508), তাই সেটা রাখা হয়নি।
- **Framer:** Code Override দিয়ে motion দেওয়া যায়। [Override](https://www.framer.com/developers/overrides/introduction), [Motion](https://motion.dev/docs/framer)।
- **Shopify:** Section-এর নাম সর্বোচ্চ ২৫ অক্ষর। [Limits](https://shopify.dev/docs/storefronts/themes/architecture/limits)।
- **Wix:** `global.css` আর custom class শুধু [Wix Studio-তে](https://support.wix.com/en/article/studio-editor-about-css-editing)। সেখানে `@keyframes` চলে কি না, Wix-এর লেখায় পাইনি।

### কপিরাইট

দেখতে কেমন, সেটা সাধারণত কপিরাইটে পড়ে না। কিন্তু [HTML](https://newmedialaw.proskauer.com/2016/02/05/website-html-is-copyrightable-even-if-look-and-feel-is-not/) আর [CSS কোড](https://blog.ericgoldman.org/archives/2016/03/css-and-html-code-may-be-copyrightable-media-net-v-netseer.htm), ছবি আর লেখা পড়তে পারে। তাই extension নিজে থেকেই লেখা আর ছবি বদলে নিরপেক্ষ জিনিস বসায়। এটা আইনি পরামর্শ না।

## ২. নিজে পরীক্ষা করে যা পেয়েছি

- DESIGN.md: ১১টা আসল সাইটের file Google-এর linter-এ দেওয়া হয়েছে, একটাতেও error আসেনি। সাইটগুলো: Linear, Apple, Stripe, Framer, Webflow, Allbirds, Vercel, GSAP, Resend, Refero Styles, Gr8r Studio।
- নাম: ৯টা সাইটের ২৭টা পর্দায় বিভিন্ন জায়গায় point করে নাম চোখে মেলানো হয়েছে, ভুলগুলো ঠিক করা হয়েছে। বেশির ভাগ ঠিক আসে। যে বাক্সের নিজের কোনো চেহারা নেই, সেটা এখনো শুধু "Container" নাম পায়।
- Section কপি: Framer, Resend, Webflow, Apple, Allbirds, Linear, Stripe-এর অংশ আসলের পাশে রেখে মেলানো হয়েছে। প্রায় একই আসে। পার্থক্য হয় licensed font আর canvas-এ।
- Animation-এর সময়: GSAP-এর জানা motion থেকে সময়, easing আর stagger ঠিক সংখ্যায় পড়ে।
- লুকানো animation: ১৬ গুণ ধীর করা CPU-তেও recorder নাম, সময় আর easing ঠিক ধরেছে।
- একটা সাইট পড়তে সাধারণত ১ থেকে ৮ সেকেন্ড লাগে। ভারী WebGL সাইটে ১৩ সেকেন্ডও লেগেছে।

যা পরীক্ষা হয়নি: Webflow, Wix, Framer, Shopify, WordPress আর Figma-র ভেতরে গিয়ে আসল paste। কোড ওদের লেখা নিয়ম মেনে বানানো, কিন্তু নিজের account-এ একবার করে দেখে নিতে হবে।

## ৩. আমার সুপারিশ

**কথাটা:** "What is this called?" এই প্রশ্নটাই store listing আর ad-এর প্রথম লাইন হোক। "DESIGN.md extractor" বললে ৪০,০০০ user-এর একটা ফ্রি টুলের সঙ্গে লড়তে হবে।

**দাম:** সস্তা হয়ে জেতার চেষ্টা করবেন না, ওই জায়গা Hoverify-র দখলে।

| | ফ্রি | Pro |
|---|---|---|
| নাম জানা | সব, সীমা ছাড়া | সব |
| পুরো সাইটের style | DESIGN.md | সব format |
| Section ও animation নেওয়া | মাসে ১০টা | সীমা ছাড়া |
| Library | ২৫টা save | সীমা ছাড়া |
| দাম | $0 | বছরে $59, প্রথম ২০০ জনের জন্য lifetime $99 |

নাম জানা ফ্রি থাকবে, কারণ মানুষ ওটার জন্যই install করবে আর অন্যকে বলবে। টাকা আসবে জিনিসটা নিয়ে যাওয়া থেকে, কারণ ওখানেই ঘণ্টা বাঁচে। ২০০ জনের পর lifetime বন্ধ করুন, নইলে প্রতিবার browser বদলালে বিনা আয়ে কাজ করতে হবে।

**আগে যা প্রমাণ করা দরকার:** ১০ জন designer-কে দিয়ে দেখুন, এক সপ্তাহ পরে কতজন নিজে থেকে আবার খুলেছে। পাঁচজনের কম হলে দাম নিয়ে ভাবার আগে জিনিসটা বদলাতে হবে।
