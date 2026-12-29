import{a as y,c as F,d as j,e as O,f as R,g as $,h as Ee,j as ze}from"./shared-7ON67FGY.js";var o=(e,n,r,c,a)=>({kind:e,name:n,aka:r,says:c,find:a||n}),Ie={"webgl-scene":o("motion","3D scene",["WebGL scene","Three.js scene","Shader background"],"A picture the graphics card draws live. It can move on its own, follow the pointer or follow the scroll.","webgl hero animation three.js"),"canvas-scene":o("motion","Canvas animation",["Canvas background","Generative background"],"JavaScript draws every frame of it, so it can move on its own, follow the pointer or follow the scroll.","canvas background animation"),"video-loop":o("motion","Looping video",["Background video","Autoplay video"],"A short film without sound that starts again when it ends.","background video hero"),"fade-in":o("motion","Fade in",["Opacity reveal"],"The element goes from invisible to visible without moving."),"fade-up":o("motion","Fade up",["Slide-up fade","Rise in","Fade in up"],"The element fades in while it drifts up into its place. The most common entrance on modern sites.","fade up on scroll animation"),"fade-down":o("motion","Fade down",["Fade in down","Drop in"],"The element fades in while it moves down into place."),"slide-in-left":o("motion","Slide in from the left",["Fade in left"],"The element enters from the left side and stops in place."),"slide-in-right":o("motion","Slide in from the right",["Fade in right"],"The element enters from the right side and stops in place."),"slide-up":o("motion","Slide up",["Slide in from the bottom"],"The element moves up into place without fading."),"slide-down":o("motion","Slide down",["Slide in from the top","Drop down"],"The element moves down into place without fading.","slide down animation"),"scale-in":o("motion","Scale in",["Zoom in","Grow in"],"The element grows from slightly smaller to full size as it appears."),"scale-down-in":o("motion","Scale down in",["Zoom out reveal","Settle in"],"The element starts larger than its final size and settles back into it."),"pop-in":o("motion","Pop in",["Spring in","Bounce in","Overshoot"],"The element grows past its final size, then settles, as if it were on a spring.","spring pop in animation"),"blur-in":o("motion","Blur in",["Blur reveal","Focus in","Blur fade"],"The element starts out of focus and sharpens as it appears.","blur reveal animation"),"clip-reveal":o("motion","Clip reveal",["Wipe","Mask reveal","Curtain reveal"],"A hard edge travels across the element and uncovers it.","clip-path reveal animation"),"flip-in":o("motion","3D flip in",["Rotate in","Perspective reveal"],"The element swings into place in 3D space."),"rotate-in":o("motion","Rotate in",["Spin in"],"The element turns into its final angle as it appears."),stagger:o("motion","Staggered entrance",["Cascade","Stagger children","Sequenced reveal"],"Several items play the same entrance one after another with a small delay between them.","stagger animation"),"text-split":o("motion","Split text reveal",["Word-by-word reveal","Text stagger","Kinetic type"],"A headline is cut into words, lines or letters, and each piece animates in with a small delay.","split text animation"),"text-mask":o("motion","Masked text reveal",["Text slide-up from mask","Line reveal"],"Lines of text slide up from behind an invisible edge.","masked line text reveal"),"fade-out":o("motion","Fade out",["Exit fade","Opacity exit"],"The element goes from visible to invisible.","fade out animation"),"slide-out":o("motion","Slide out",["Exit slide","Leave animation"],"The element moves away from its place as it disappears.","slide out exit animation"),"fade-through":o("motion","Fade in and out",["Fade through","Timed message"],"The element appears, stays for a moment and disappears again.","fade in then fade out animation"),shift:o("motion","Shift",["Nudge","Move to a new place"],"The element slides from one place to another and stays there.","css translate transition"),loading:o("motion","Loading animation",["Loader","Spinner","Preloader"],"It moves while something is still loading, so people know to wait.","loading animation"),marquee:o("motion","Marquee",["Ticker","Infinite scroll strip","Logo loop"],"A row of content slides sideways forever. The content is doubled so the loop has no visible seam.","infinite marquee"),spin:o("motion","Spin",["Rotate loop","Spinner"],"The element turns around its centre at a steady speed."),float:o("motion","Float",["Hover loop","Levitate","Bobbing"],"The element drifts gently up and down forever, as if it had no weight.","floating animation loop"),pulse:o("motion","Pulse",["Breathing","Heartbeat"],"The element fades or grows slightly and returns, again and again, to draw the eye."),ping:o("motion","Ping",["Radar pulse","Sonar ring"],"A ring grows outward and fades away, usually behind a status dot.","ping dot animation"),blink:o("motion","Blink",["Cursor blink"],"The element switches on and off in hard steps, like a text cursor."),shimmer:o("motion","Shimmer",["Shine","Skeleton loading","Sheen sweep"],"A band of light sweeps across the surface.","shimmer effect"),"gradient-shift":o("motion","Animated gradient",["Gradient shift","Moving gradient"],"The gradient slides behind the element so its colours seem to flow.","animated gradient background"),orbit:o("motion","Orbit",["Circling icons"],"The element travels around a centre point on a circular path."),shake:o("motion","Shake",["Wiggle","Jitter"],"The element moves quickly from side to side, often to signal an error."),bounce:o("motion","Bounce",["Bouncing loop"],"The element jumps up and falls back, again and again."),typewriter:o("motion","Typewriter",["Typing effect","Text typing"],"Text appears one character at a time, as if someone were typing it.","typewriter text effect"),loop:o("motion","Ambient loop",["Idle animation"],"The element keeps moving on its own while nobody touches it."),"line-draw":o("motion","Line drawing",["SVG path drawing","Self-drawing line"],"A line draws itself from one end to the other, as if by an invisible pen.","svg line drawing animation"),parallax:o("motion","Parallax",["Depth scroll","Scroll speed offset"],"The element moves at a different speed from the page while you scroll, which creates depth."),"scroll-scrub":o("motion","Scroll-linked animation",["Scrub","Scroll-driven animation"],"The animation has no clock of its own. It moves forward and backward with the scrollbar.","scroll scrub animation"),"scroll-scale":o("motion","Scale on scroll",["Zoom on scroll","Scroll zoom"],"The element grows or shrinks as you scroll past it."),"horizontal-scroll":o("motion","Horizontal scroll section",["Sideways scroll","Scroll-jacked gallery"],"You scroll down, but the content moves sideways.","horizontal scroll section"),pin:o("motion","Pinned section",["Sticky scroll section","Scroll pinning"],"The section stays fixed on screen while its content changes with the scroll.","pinned scroll section"),"progress-bar":o("motion","Scroll progress bar",["Reading progress"],"A thin bar fills up to show how far down the page you are."),"text-fill":o("motion","Scroll text fill",["Text highlight on scroll","Word-by-word opacity"],"Words go from faint to solid as you scroll through the paragraph.","text reveal on scroll opacity"),"hover-lift":o("motion","Lift on hover",["Hover raise","Card lift"],"The element rises a few pixels under the cursor, often with a deeper shadow.","card hover lift"),"hover-grow":o("motion","Grow on hover",["Scale on hover","Hover zoom"],"The element gets slightly larger under the cursor."),"hover-shrink":o("motion","Shrink on hover",["Press in"],"The element gets slightly smaller under the cursor."),"hover-image-zoom":o("motion","Image zoom on hover",["Zoom inside frame"],"The picture grows inside its frame while the frame stays still.","image zoom on hover overflow hidden"),"hover-underline":o("motion","Underline draw",["Animated underline","Underline slide"],"A line grows under the text when you point at it.","animated underline hover"),"hover-colour":o("motion","Colour change on hover",["Hover tint"],"Text, background or border changes colour under the cursor."),"hover-shadow":o("motion","Shadow on hover",["Glow on hover"],"A shadow or glow appears or deepens under the cursor."),"hover-fade":o("motion","Fade on hover",["Opacity hover"],"The element becomes more or less see-through under the cursor."),"hover-reveal":o("motion","Reveal on hover",["Hover overlay","Hidden until hover"],"Something hidden appears when you point at the element."),"hover-nudge":o("motion","Nudge on hover",["Arrow slide","Icon nudge"],"A small part, usually an arrow, slides a few pixels when you point at the element.","arrow nudge on hover"),"hover-swap":o("motion","Text roll on hover",["Text swap","Rolling text button"],"The label slides out and an identical copy slides in behind it.","text roll button hover"),"hover-tilt":o("motion","Tilt on hover",["3D card tilt"],"The element turns slightly in 3D under the cursor."),"hover-generic":o("motion","Hover effect",["Hover state"],"The element changes its look when you point at it."),magnetic:o("motion","Magnetic cursor effect",["Magnetic button","Cursor attraction"],"The element leans toward the cursor when it comes near, then springs back.","magnetic button effect"),"custom-cursor":o("motion","Custom cursor",["Cursor follower","Trailing cursor"],"A shape of its own follows the pointer or replaces it.","custom cursor animation"),press:o("motion","Press feedback",["Tap feedback","Active state","Micro-interaction"],"The element reacts at the moment you press it, often by getting a little smaller.","button press micro interaction"),"page-transition":o("motion","Page transition",["View transition","Route transition"],"One page moves or fades into the next instead of switching at once.","page transition animation"),transition:o("motion","Transition",["State change"],"The element moves smoothly between two states."),"count-up":o("motion","Number ticker",["Count up","Animated counter"],"A number counts up to its final value.","count up number animation"),"colour-shift":o("motion","Colour shift",["Colour transition"],"The colour of the element changes over time."),resize:o("motion","Size change",["Expand / collapse","Accordion motion"],"The element grows or shrinks its box, and the things around it move to make room."),"smooth-scroll":o("motion","Smooth scroll",["Inertia scroll","Momentum scroll","Lenis scroll"],"The page glides to a stop after you scroll instead of stopping dead.","lenis smooth scroll"),lottie:o("motion","Lottie animation",["Vector animation","After Effects export"],"A vector animation made in After Effects or a similar tool and played from a small file."),"custom-motion":o("motion","Custom motion",[],"This motion does not match a common pattern. The exact values are below."),"linear-gradient":o("gradient","Linear gradient",["Colour fade"],"Colours blend along a straight line."),"radial-gradient":o("gradient","Radial gradient",["Circular gradient"],"Colours spread outward from a point."),"conic-gradient":o("gradient","Conic gradient",["Angular gradient","Sweep gradient"],"Colours turn around a centre point like the hand of a clock.","conic gradient"),"mesh-gradient":o("gradient","Mesh gradient",["Multi-point gradient","Blurry gradient","Fluid gradient"],"Several soft colour spots overlap and melt into one another.","mesh gradient background"),glow:o("gradient","Radial glow",["Spotlight","Halo"],"One soft colour fades out to nothing from a centre point, like a lamp behind the content.","radial glow background"),aurora:o("gradient","Aurora blobs",["Blurred blobs","Blur orbs","Ambient glow"],"Large coloured shapes, blurred so much that only a soft cloud of colour is left.","aurora blur background"),scrim:o("gradient","Scrim",["Gradient overlay","Fade overlay"],"A colour that fades to transparent. It sits over a picture so text stays readable, or hides a hard edge.","image scrim gradient overlay"),stripes:o("gradient","Hard-stop stripes",["Striped background","Diagonal hatch"],"The colours do not blend. They switch at a hard line, which makes stripes.","css stripe pattern"),"dot-grid":o("gradient","Dot grid",["Dotted background","Dot matrix"],"Tiny dots repeat across the background.","dot grid background css"),"line-grid":o("gradient","Grid lines",["Blueprint grid","Graph paper background"],"Thin lines repeat in both directions, like graph paper.","grid lines background css"),"text-gradient":o("gradient","Gradient text",["Gradient clip","Text fill gradient"],"The gradient shows only through the letters.","css gradient text"),"border-gradient":o("gradient","Gradient border",["Glowing border"],"The border is a gradient instead of one flat colour.","gradient border css"),holographic:o("gradient","Holographic gradient",["Iridescent","Rainbow foil"],"Many bright hues run into one another, like foil.","holographic gradient"),"edge-fade":o("effect","Edge fade mask",["Fade mask","Gradient mask"],"The content fades to nothing at its edges, often on both ends of a logo strip.","css mask fade edges"),glass:o("effect","Frosted glass",["Glassmorphism","Backdrop blur"],"A see-through surface that blurs whatever is behind it.","glassmorphism"),grain:o("effect","Film grain",["Noise texture","Grain overlay"],"A fine layer of noise that makes flat colour feel like paper or film.","noise texture overlay css"),"soft-shadow":o("effect","Layered soft shadow",["Smooth shadow","Stacked shadow"],"Several faint shadows on top of each other, which look more natural than one heavy shadow.","layered box shadow"),ring:o("effect","Shadow ring",["Outline ring","Hairline ring"],"A thin outline made with a shadow, so it takes no space."),"inner-shine":o("effect","Inner highlight",["Inset highlight","Bevel edge"],"A thin light line on the inside edge that makes the surface look lit from above.","inset box shadow highlight"),neumorphism:o("effect","Neumorphism",["Soft UI"],"A light and a dark shadow on opposite sides make the element look pressed out of the background."),"coloured-glow":o("effect","Coloured glow",["Glow shadow","Neon glow"],"The shadow has a colour of its own, so the element seems to give off light."),blend:o("effect","Blend mode",["Difference cursor","Multiply"],"The element mixes its colours with whatever lies behind it.","mix-blend-mode"),"shape-mask":o("effect","Shape mask",["Clip-path shape","Masked image"],"The element is cut to a custom outline.","css clip-path shape"),"nav-links":o("part","Navigation links",["Menu","Nav menu"],"The row of main links inside the navigation bar."),"section-header":o("part","Section header",["Heading block","Section intro","Title block"],"The title of a section with its line of text."),"nav-bar":o("part","Navigation bar",["Navbar","Header","Top bar"],"The row at the top with the logo and the main links."),"nav-sticky":o("part","Sticky navigation bar",["Fixed header","Sticky navbar"],"A navigation bar that stays on screen while you scroll.","sticky navbar"),"nav-floating":o("part","Floating pill navigation",["Island navbar","Pill nav","Capsule header"],"A rounded navigation bar that floats above the page with space around it.","floating pill navbar"),hero:o("part","Hero section",["Masthead","Above the fold"],"The first screen: the main promise, a short explanation and the main button.","hero section"),"hero-split":o("part","Split hero",["Two-column hero"],"A first screen with text on one side and a picture or product on the other."),"logo-strip":o("part","Logo strip",["Logo cloud","Trusted by","Client logos"],"A row of customer or press logos that builds trust.","logo cloud section"),bento:o("part","Bento grid",["Bento box layout","Mixed-size grid"],"Boxes of different sizes fitted together in one grid, like a lunch box.","bento grid section"),"card-grid":o("part","Card grid",["Feature grid","Tile grid"],"Cards of the same size in rows and columns.","feature grid section"),card:o("part","Card",["Tile","Panel"],"A box that groups one idea: a title, some text and often a picture or a link."),pricing:o("part","Pricing table",["Pricing section","Plans"],"Plans side by side with their prices and what they include.","pricing section"),testimonials:o("part","Testimonials",["Wall of love","Customer quotes"],"Quotes from customers.","testimonial section"),faq:o("part","FAQ accordion",["Accordion","Collapsible list","Disclosure"],"A list of questions. Each one opens to show its answer.","faq accordion"),stats:o("part","Stats row",["Key figures","Metrics strip"],"A few large numbers with short labels.","stats section"),"cta-band":o("part","Call-to-action band",["CTA section","Closing banner"],"A short section with one message and one main button.","cta section"),footer:o("part","Footer",["Site footer","Fat footer"],"The bottom of the page with the remaining links and legal text."),"feature-split":o("part","Split feature section",["Alternating rows","Media and text","Zigzag layout"],"Text on one side, a picture on the other.","split feature section"),carousel:o("part","Carousel",["Slider","Swiper"],"Items in a row that you swipe or click through.","carousel slider"),tabs:o("part","Tabs",["Tab bar"],"Labels that switch the content below them."),segmented:o("part","Segmented control",["Pill tabs","Toggle group"],"A small group of options in one pill where only one is active.","segmented control ui"),features:o("part","Feature section",["Feature row","Benefits section","Feature columns"],"A heading with a few short points side by side, one per benefit.","feature section"),announcement:o("part","Announcement bar",["Top banner","Promo bar"],"A thin strip above the navigation with one message."),"button-primary":o("part","Primary button",["Call to action","CTA button","Solid button"],"The filled button for the main action."),"button-pill":o("part","Pill button",["Capsule button","Rounded-full button"],"A button with fully round ends.","pill button"),"button-outline":o("part","Outline button",["Ghost button","Secondary button","Bordered button"],"A button with a border and no fill."),"button-icon":o("part","Icon button",["Icon-only button"],"A button with an icon and no text."),"button-group":o("part","Button group",["Button pair","CTA group","Actions"],"Two or more buttons that belong together."),"accordion-row":o("part","Accordion row",["Collapsible row","Accordion header","Disclosure"],"A line you press to open the text under it.","accordion component"),"button-text":o("part","Text button",["Link button","Tertiary button"],"A button that looks like plain text."),link:o("part","Text link",["Inline link"],"Words you can click."),badge:o("part","Badge",["Chip","Tag","Pill label","Eyebrow"],"A small rounded label for a status, a category or a short note.","badge ui"),avatar:o("part","Avatar",["Profile picture"],"A small round picture of a person."),"avatar-stack":o("part","Avatar stack",["Avatar group","Facepile"],"Small round portraits that overlap one another.","avatar stack ui"),input:o("part","Text field",["Input","Form field"],"A box to type in."),search:o("part","Search field",["Search bar"],"A box to type a search in."),form:o("part","Form",["Sign-up form","Contact form"],"Fields and a button that send something."),newsletter:o("part","Email capture",["Newsletter form","Inline sign-up"],"One email field with one button.","email capture form"),switch:o("part","Toggle switch",["Switch"],"A small slider that turns something on or off."),checkbox:o("part","Checkbox",["Tick box"],"A small box you can tick."),dialog:o("part","Modal dialog",["Popup","Lightbox"],"A window that sits above the page until you close it.","modal dialog"),dropdown:o("part","Dropdown menu",["Popover menu","Mega menu"],"A list that opens from a button or link."),breadcrumb:o("part","Breadcrumbs",["Breadcrumb trail"],"Small links that show where you are in the site."),table:o("part","Table",["Data table"],"Rows and columns of information."),"code-block":o("part","Code block",["Snippet"],"Code shown in its own box."),timeline:o("part","Steps",["Timeline","How it works","Process section"],"Numbered or connected steps in order.","how it works section"),gallery:o("part","Image gallery",["Photo grid","Masonry"],"A group of pictures laid out together."),"heading-display":o("part","Display headline",["Hero headline","Big type"],"Very large text that sets the tone of the page."),heading:o("part","Heading",["Section title"],"The title of a section."),eyebrow:o("part","Eyebrow",["Kicker","Overline","Pre-heading"],"A small line of text above a heading that says what the section is about.","eyebrow text ui"),"body-text":o("part","Body text",["Paragraph","Copy"],"Regular reading text."),list:o("part","List",[],"Items one under the other."),"check-list":o("part","Checklist",["Feature list","Tick list"],"A list with a tick or icon before each line."),divider:o("part","Divider",["Hairline","Separator","Rule"],"A thin line between two parts."),section:o("part","Section",["Page block"],"One horizontal slice of the page."),page:o("part","Page wrapper",["Main content","Page container"],"The box around the whole page. Pick one section inside it instead."),container:o("part","Container",["Wrapper","Layout box"],"An invisible box that holds and arranges other things."),row:o("part","Row",["Flex row","Inline group"],"Things placed side by side."),stack:o("part","Stack",["Flex column","Vertical group"],"Things placed one under the other with even spacing."),photo:o("image","Photo",["Image"],"A picture file."),"image-cover":o("image","Cover image",["Full-bleed image","object-fit: cover"],"The picture fills its frame and the overflow is cut off.","object-fit cover"),screenshot:o("image","Product screenshot",["App shot","UI mockup"],"A picture of the product itself.","product screenshot hero"),illustration:o("image","Illustration",["Vector art","Spot illustration"],"A drawn picture rather than a photo."),"video-bg":o("image","Background video",["Looping video","Hero video"],"A silent video that plays on a loop behind or beside the content.","background video hero"),video:o("image","Video",["Video player"],"A moving picture that plays inside the page."),canvas:o("image","Canvas scene",["WebGL","Shader background","3D scene"],"Graphics drawn live by code, often in 3D. They have no HTML inside to copy.","webgl shader background"),embed:o("image","Embedded page",["iframe","Widget"],"Another page shown inside this one."),icon:o("icon","Icon",[],"A small symbol."),logo:o("icon","Logo",["Wordmark","Brand mark"],"The mark of a company. Logos are trademarks, so use your own.")};var it=e=>({id:e,...Ie[e]||Ie.container});var v=e=>{let n=parseFloat(e);return Number.isFinite(n)?n:0};var Fe=e=>/calc\(/.test(e)?e.replace(/calc\(([^()]*)\)/g,(n,r)=>{let c=r.match(/-?[\d.]+%/);if(c&&!/[*/]/.test(r))return c[0];let a=r.match(/^\s*(-?[\d.]+)\s*\*\s*(-?[\d.]+)(px|%|r?em|v[wh])?\s*$/)||r.match(/^\s*(-?[\d.]+)(?:px|%)?\s*\*\s*(-?[\d.]+)(px|%)?\s*$/);return a?`${a[1]*a[2]}${a[3]||"px"}`:n}):e;function Pe(e){let n={x:0,y:0,z:0,scaleX:1,scaleY:1,rotate:0,rotateX:0,rotateY:0,skew:0,unit:"px",unitX:"px"},r=(a,u)=>{n[a]+=v(u),/%$/.test(u)&&(n[a==="x"?"unitX":"unit"]="%")},c=a=>v(a)*(/turn/.test(a)?360:/rad/.test(a)?180/Math.PI:1);for(let[,a,u]of(e.transform&&e.transform!=="none"?Fe(String(e.transform)):"").matchAll(/([a-zA-Z0-9]+)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g)){let i=u.split(/\s*,\s*/).map(l=>l.trim());if(a==="translate")r("x",i[0]),r("y",i[1]||"0");else if(a==="translateX")r("x",i[0]);else if(a==="translateY")r("y",i[0]);else if(a==="translate3d")r("x",i[0]),r("y",i[1]),n.z+=v(i[2]);else if(a==="translateZ")n.z+=v(i[0]);else if(a==="scale"||a==="scale3d")n.scaleX*=v(i[0]),n.scaleY*=v(i[1]??i[0]);else if(a==="scaleX")n.scaleX*=v(i[0]);else if(a==="scaleY")n.scaleY*=v(i[0]);else if(a==="rotate"||a==="rotateZ")n.rotate+=c(i[0]);else if(a==="rotateX")n.rotateX+=c(i[0]);else if(a==="rotateY")n.rotateY+=c(i[0]);else if(a.startsWith("skew"))n.skew+=c(i[0]);else if(a==="matrix"){let[l,p,h,g,m,z]=i.map(v);n.x+=m,n.y+=z,n.scaleX*=Math.hypot(l,p),n.scaleY*=Math.hypot(h,g)*Math.sign(l*g-p*h||1),n.rotate+=Math.atan2(p,l)*180/Math.PI}else if(a==="matrix3d"){let l=i.map(v);n.x+=l[12],n.y+=l[13],n.z+=l[14];let p=Math.hypot(l[0],l[1],l[2]),h=Math.hypot(l[4],l[5],l[6]);n.scaleX*=p,n.scaleY*=h,n.rotateY+=Math.asin(Math.max(-1,Math.min(1,-l[2]/(p||1))))*180/Math.PI,n.rotateX+=Math.atan2(l[6],l[10])*180/Math.PI,n.rotate+=Math.atan2(l[1],l[0])*180/Math.PI}}if(e.translate&&e.translate!=="none"){let a=Fe(String(e.translate)).split(/\s+/);r("x",a[0]),r("y",a[1]||"0")}if(e.scale&&e.scale!=="none"){let a=String(e.scale).split(/\s+/);n.scaleX*=/%/.test(a[0])?v(a[0])/100:v(a[0]),n.scaleY*=a[1]?/%/.test(a[1])?v(a[1])/100:v(a[1]):/%/.test(a[0])?v(a[0])/100:v(a[0])}return e.rotate&&e.rotate!=="none"&&(n.rotate+=c(String(e.rotate).split(/\s+/).pop())),n}var kt=e=>!!e.overshoot||rt(e.easing)||/linear\([^)]*1\.0[1-9]/.test(e.easing||""),xe=e=>(e||"").match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number),rt=e=>{let n=xe(e);return!!n&&(n[1]>1.05||n[3]>1.05)},Xe={linear:[0,0,1,1],ease:[.25,.1,.25,1],"ease-in":[.42,0,1,1],"ease-out":[0,0,.58,1],"ease-in-out":[.42,0,.58,1],"cubic-bezier(0.33, 1, 0.68, 1)":[.33,1,.68,1],"cubic-bezier(0.25, 1, 0.5, 1)":[.25,1,.5,1],"cubic-bezier(0.22, 1, 0.36, 1)":[.22,1,.36,1],"cubic-bezier(0.16, 1, 0.3, 1)":[.16,1,.3,1],"cubic-bezier(0.65, 0, 0.35, 1)":[.65,0,.35,1],"cubic-bezier(0.76, 0, 0.24, 1)":[.76,0,.24,1],"cubic-bezier(0.87, 0, 0.13, 1)":[.87,0,.13,1],"cubic-bezier(0.4, 0, 0.2, 1)":[.4,0,.2,1],"cubic-bezier(0.32, 0, 0.67, 0)":[.32,0,.67,0],"cubic-bezier(0.5, 0, 0.75, 0)":[.5,0,.75,0],"cubic-bezier(0.34, 1.56, 0.64, 1)":[.34,1.56,.64,1]};function J([e,n,r,c],a){let u=0,i=1,l=a,p=(h,g,m)=>3*h*m*(1-m)**2+3*g*m*m*(1-m)+m**3;for(let h=0;h<22;h++)l=(u+i)/2,p(e,r,l)<a?u=l:i=l;return p(n,c,l)}function Le(e){if(!e)return"the default curve";let n={linear:"steady speed",ease:"a soft start and a softer stop","ease-in":"slow start, fast finish","ease-out":"fast start, soft stop","ease-in-out":"soft start and soft stop"};if(n[e])return n[e];if(/^steps?/.test(e))return"hard steps, no blending";if(/^linear\(/.test(e))return"a spring that settles";let r=xe(e);if(!r)return e;if(r[1]>1.05||r[3]>1.05)return"a small overshoot before it settles";let c=J(r,.25),a=J(r,.75);return c>.6?"very fast start, long soft stop":c>.33&&a>.8?"fast start, soft stop":c<.17&&a>.83?"soft start and soft stop":c<.17?"slow start, fast finish":"close to steady speed"}var we={linear:"none",ease:"power1.out","ease-in":"power1.in","ease-out":"power1.out","ease-in-out":"power1.inOut","cubic-bezier(0.33, 1, 0.68, 1)":"power2.out","cubic-bezier(0.25, 1, 0.5, 1)":"power3.out","cubic-bezier(0.22, 1, 0.36, 1)":"power4.out","cubic-bezier(0.16, 1, 0.3, 1)":"expo.out","cubic-bezier(0.65, 0, 0.35, 1)":"power2.inOut","cubic-bezier(0.76, 0, 0.24, 1)":"power3.inOut","cubic-bezier(0.87, 0, 0.13, 1)":"expo.inOut","cubic-bezier(0.34, 1.56, 0.64, 1)":"back.out(1.7)"};function Z(e){if(we[e])return we[e];let n=xe(e);if(!n)return/^linear\(/.test(e||"")?"back.out(1.7)":/^steps/.test(e||"")?e.replace(/steps\((\d+).*/,"steps($1)"):"power2.out";let r="power2.out",c=9;for(let[a,u]of Object.entries(we)){let i=Xe[a],l=0;for(let p=1;p<10;p++)l+=(J(n,p/10)-J(i,p/10))**2;l<c&&(c=l,r=u)}return r}var Mt=Object.entries(Xe).map(([e,n])=>[e,Float64Array.from({length:129},(r,c)=>J(n,c/128))]);var Q=e=>(e.startsWith("webkit")?"-":"")+e.replace(/[A-Z]/g,n=>"-"+n.toLowerCase()),S=e=>`${Math.round(e)/1e3}`,ee=e=>e>=1e3?`${Math.round(e/10)/100}s`:`${Math.round(e)}ms`,D=e=>Object.entries(e).filter(([n,r])=>r!=null&&r!==""&&!["offset","easing","composite","computedOffset"].includes(n)),ce=e=>e.id.replace(/^hover-/,"");function at(e,n){let r=e.frames.length;return`@keyframes ${n} {
${e.frames.map((c,a)=>`  ${Math.round((c.offset??a/Math.max(1,r-1))*1e3)/10}% { ${D(c).map(([u,i])=>`${Q(u)}: ${i};`).join(" ")} }`).join(`
`)}
}`}var re=e=>`@media (prefers-reduced-motion: reduce) {
  ${e} { animation: none; transition: none; }
}`;function Ct(e){if(A[e.id]&&!e.frames?.length)return A[e.id].css;let n=ce(e),r=ee(e.duration||600),c=e.easing||"ease";if(e.id==="count-up")return`/* Add to your page, then give the number: <span data-count="${(e.numbers?.[1]||"100").replace(/"/g,"")}"></span> */`;if(e.trigger==="hover"||e.trigger==="press"){let h=e.trigger==="press"?"active":"hover",g=e.frames[0],m=e.frames[e.frames.length-1],z=D(m).map(([k])=>Q(k)),de=e.onChild?`.${n} > *`:`.${n}`,q=e.onChild?`.${n}:${h} > *`:`.${n}:${h}`,P=e.pseudo||"";return`${e.isImage&&e.onChild?`.${n} { overflow: hidden; }
`:""}${de}${P} {
${D(g).map(([k,M])=>`  ${Q(k)}: ${M};`).join(`
`)}
  transition: ${z.map(k=>`${k} ${r} ${c}`).join(", ")};
}
${q}${P} {
${D(m).map(([k,M])=>`  ${Q(k)}: ${M};`).join(`
`)}
}
${re(de+P)}`}let a=e.raw||at(e,n),u=(e.raw?.match(/@keyframes\s+([^\s{]+)/)||[])[1]||n;if(e.trigger==="scroll")return`.${n} {
  animation: ${u} linear both;
  animation-timeline: view();
  animation-range: ${e.range||"cover 0% cover 100%"};
}
${a}
${re(`.${n}`)}`;let i=e.iterations===1/0||e.iterations===-1,l=`${u} ${r} ${c}${e.delay?` ${ee(e.delay)}`:""}${i?" infinite":" both"}${e.direction&&e.direction!=="normal"?` ${e.direction}`:""}`,p=e.id==="marquee"?`/* Put the content twice inside .${n}, side by side, so the loop has no seam. */
.${n}-frame { overflow: hidden; }
.${n} { display: flex; width: max-content; }
`:"";return e.trigger==="state"?`/* Add the class is-on to play it. */
.${n}.is-on { animation: ${l}; }
${a}
${re(`.${n}.is-on`)}`:i||e.trigger==="load"?`${p}.${n} { animation: ${l}; }
${e.stagger?`.${n}:nth-child(n) { animation-delay: calc(var(--i, 0) * ${Math.round(e.stagger)}ms); }
`:""}${a}
${re(`.${n}`)}`:`.${n} { opacity: 0; }
.${n}.is-visible {
  opacity: 1;
  animation: ${l};
${e.stagger?`  animation-delay: calc(var(--i, 0) * ${Math.round(e.stagger)}ms);
`:""}}
${a}
@media (prefers-reduced-motion: reduce) {
  .${n} { opacity: 1; animation: none; }
}`}function st(e){let n=ce(e);return e.id==="count-up"?`const run = (el) => {
  const end = parseFloat(el.dataset.count.replace(/[^\\d.]/g, ''));
  const [before, after] = el.dataset.count.split(/[\\d.,]+/);
  const start = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - start) / ${e.duration||1500});
    el.textContent = before + Math.round(end * (1 - (1 - p) ** 3)).toLocaleString() + (after || '');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { run(e.target); seen.unobserve(e.target); }
}));
document.querySelectorAll('[data-count]').forEach((el) => seen.observe(el));`:e.id==="typewriter"?`document.querySelectorAll('.typewriter').forEach((el) => {
  const text = el.textContent; el.textContent = '';
  [...text].forEach((c, i) => setTimeout(() => { el.textContent += c; }, i * ${Math.max(20,Math.round((e.duration||1500)/30))}));
});`:e.trigger!=="view"?"":`// Plays once, the first time each element enters the screen.
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-visible'); seen.unobserve(e.target); }
}), { threshold: 0.2 });
document.querySelectorAll('.${n}').forEach((el, i) => {
${e.stagger?`  el.style.setProperty('--i', [...el.parentElement.children].indexOf(el));
`:""}  seen.observe(el);
});`}var se=(e,n)=>{let r=Pe(e),c={};if(e.opacity!=null&&(c[n?"autoAlpha":"opacity"]=+e.opacity),e.transform||e.translate||e.scale||e.rotate){let a=(u,i,l)=>{c[l==="%"&&n?`${u}Percent`:u]=l==="%"&&!n?`${i}%`:+i.toFixed(2)};a("x",r.x,r.unitX),a("y",r.y,r.unit),Math.abs(r.scaleX-r.scaleY)<.01?c.scale=+r.scaleX.toFixed(3):(c.scaleX=+r.scaleX.toFixed(3),c.scaleY=+r.scaleY.toFixed(3)),c[n?"rotation":"rotate"]=+r.rotate.toFixed(1),c[n?"rotationX":"rotateX"]=+r.rotateX.toFixed(1),c[n?"rotationY":"rotateY"]=+r.rotateY.toFixed(1)}for(let[a,u]of D(e))["opacity","transform","translate","scale","rotate"].includes(a)||(c[a]=/^-?[\d.]+$/.test(u)?+u:u);return c};function le(e,n){let r=se(e.frames[0]||{},n),c=se(e.frames[e.frames.length-1]||{},n),a={x:0,y:0,scale:1,scaleX:1,scaleY:1,rotate:0,rotation:0,rotateX:0,rotateY:0,rotationX:0,rotationY:0,xPercent:0,yPercent:0,opacity:1,autoAlpha:1};for(let u of new Set([...Object.keys(r),...Object.keys(c)]))r[u]??=a[u],c[u]??=a[u],(r[u]===c[u]||r[u]==null||c[u]==null)&&(delete r[u],delete c[u]);return[r,c]}var w=e=>`{ ${Object.entries(e).map(([n,r])=>`${n}: ${typeof r=="string"?JSON.stringify(r):r}`).join(", ")} }`,K=(e,n)=>`{ ${[...Object.entries(e).map(([r,c])=>`${r}: ${typeof c=="string"?JSON.stringify(c):c}`),...n].join(", ")} }`;function Et(e){if(A[e.id]&&!e.frames?.length)return A[e.id].gsap||"";let n=ce(e),[r,c]=le(e,!0),a=e.iterations===1/0||e.iterations===-1;if(e.id==="count-up")return`gsap.registerPlugin(ScrollTrigger);
gsap.from(".count", {
  textContent: 0, duration: ${S(e.duration||1500)}, ease: "power2.out", snap: { textContent: 1 },
  scrollTrigger: ".count"
});`;if(e.id==="smooth-scroll")return`import Lenis from "lenis";
const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);`;if(e.trigger==="hover")return`document.querySelectorAll(".${n}").forEach((el) => {
  const target = ${e.onChild?"el.firstElementChild":"el"};
  const move = gsap.to(target, ${K(c,[`duration: ${S(e.duration||300)}`,`ease: "${Z(e.easing)}"`,"paused: true"])});
  el.addEventListener("mouseenter", () => move.play());
  el.addEventListener("mouseleave", () => move.reverse());
});`;if(e.trigger==="press")return`document.querySelectorAll(".${n}").forEach((el) => {
  const move = gsap.to(el, ${K(c,[`duration: ${S(e.duration||120)}`,`ease: "${Z(e.easing)}"`,"paused: true"])});
  el.addEventListener("pointerdown", () => move.play());
  ["pointerup", "pointerleave"].forEach((name) => el.addEventListener(name, () => move.reverse()));
});`;let u=[`duration: ${S(e.duration||600)}`,`ease: "${Z(e.easing)}"`];if(e.delay&&u.push(`delay: ${S(e.delay)}`),e.stagger&&u.push(`stagger: ${S(e.stagger)}`),e.trigger==="scroll")return`gsap.registerPlugin(ScrollTrigger);
gsap.fromTo(".${n}", ${w(r)}, ${K(c,['ease: "none"',`scrollTrigger: { trigger: ".${n}", start: "${e.st?.start||"top bottom"}", end: "${e.st?.end||"bottom top"}", scrub: ${e.st?.scrub??!0}${e.pinned?", pin: true":""} }`])});`;if(a&&e.frames.length>2)return`gsap.to(".${n}", {
  keyframes: [${e.frames.slice(1).map(l=>w(se(l,!0))).join(", ")}],
  duration: ${S(e.duration||2e3)}, ease: "${Z(e.easing)}", repeat: -1
});`;if(a)return`gsap.fromTo(".${n}", ${w(r)}, ${K(c,[...u,"repeat: -1",.../alternate/.test(e.direction||"")?["yoyo: true"]:[]])});`;let i=e.trigger==="view"?[`scrollTrigger: { trigger: ".${n}", start: "${e.st?.start||"top 85%"}" }`]:[];return`${i.length?`gsap.registerPlugin(ScrollTrigger);
`:""}gsap.fromTo(".${n}", ${w(r)}, ${K(c,[...u,...i])});`}function zt(e){if(A[e.id]&&!e.frames?.length)return A[e.id].motion||"";if(e.id==="count-up")return dt(e);let[n,r]=le(e,!1),c=(e.easing||"").match(/cubic-bezier\(([^)]+)\)/)?.[1],a={linear:'"linear"',"ease-in":'"easeIn"',"ease-out":'"easeOut"',"ease-in-out":'"easeInOut"'}[e.easing]||(c?`[${c}]`:'"easeOut"'),u=e.overshoot||/^linear\(/.test(e.easing||""),i=e.iterations===1/0||e.iterations===-1,l=u?'{ type: "spring", stiffness: 260, damping: 18 }':`{ duration: ${S(e.duration||600)}, ease: ${a}${e.delay?`, delay: ${S(e.delay)}`:""}${i?`, repeat: Infinity${/alternate/.test(e.direction||"")?', repeatType: "reverse"':""}`:""} }`;if(e.trigger==="press")return`import { motion } from "motion/react";

<motion.button whileTap={${w(r)}} transition={${l}}>
  \u2026
</motion.button>`;if(e.trigger==="hover")return`import { motion } from "motion/react";

<motion.div whileHover={${w(r)}} transition={${l}}>
  \u2026
</motion.div>`;if(e.trigger==="scroll"){let p=Object.keys(r)[0]||"y";return`import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function ${Oe(e.id)}({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ${p} = useTransform(scrollYProgress, [0, 1], [${JSON.stringify(n[p])}, ${JSON.stringify(r[p])}]);
  return <motion.div ref={ref} style={{ ${p} }}>{children}</motion.div>;
}`}if(i){let p=Object.keys(r),h=e.frames.length>2?e.frames.map(m=>se(m,!1)):null,g=h?`{ ${p.concat(Object.keys(h[1]||{}).filter(m=>!p.includes(m)&&h.some(z=>z[m]!==h[0][m]))).map(m=>`${m}: [${h.map(z=>JSON.stringify(z[m]??0)).join(", ")}]`).join(", ")} }`:w(r);return`import { motion } from "motion/react";

<motion.div${h?"":` initial={${w(n)}}`} animate={${g}} transition={${l}}>
  \u2026
</motion.div>`}return e.stagger?`import { motion } from "motion/react";

const list = { show: { transition: { staggerChildren: ${S(e.stagger)} } } };
const item = {
  hidden: ${w(n)},
  show: { ...${w(r)}, transition: ${l} },
};

<motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
  {items.map((x) => <motion.li key={x.id} variants={item}>{x.label}</motion.li>)}
</motion.ul>`:`import { motion } from "motion/react";

<motion.div
  initial={${w(n)}}
  ${e.trigger==="view"?"whileInView":"animate"}={${w(r)}}
  ${e.trigger==="view"?`viewport={{ once: true, amount: 0.2 }}
  `:""}transition={${l}}
>
  \u2026
</motion.div>`}var Oe=e=>e.replace(/(^|-)(\w)/g,(n,r,c)=>c.toUpperCase()),Re=e=>e&&!/^[a-z][a-z0-9-]*$/.test(e)?e:"";function ke(e){let[n,r]=le(e,!1),c={opacity:"opacity",x:"horizontal position",y:"vertical position",scale:"scale",scaleX:"width scale",scaleY:"height scale",rotate:"rotation",rotateX:"X rotation",rotateY:"Y rotation",filter:"blur"},a=(h,g)=>typeof g=="number"&&(h==="x"||h==="y")?`${g}px`:typeof g=="number"&&/rotate/.test(h)?`${g}\xB0`:g;if(!Object.keys(r).length&&e.frames.length>2){let h=e.frames.slice(1,-1).map(g=>le({frames:[e.frames[0],g]},!1)).sort((g,m)=>Object.keys(m[1]).length-Object.keys(g[1]).length)[0];h&&(Object.assign(n,h[0]),Object.assign(r,h[1]))}let u=h=>typeof h=="string"?h.replace(/rgba?\([^()]*\)/g,g=>{let m=y(g);return m?O(m):g}):h,i=h=>h==="filter"&&!/blur/.test(`${n[h]}${r[h]}`)?/brightness/.test(`${n[h]}${r[h]}`)?"brightness":"filter":c[h]||Q(h).replace(/-/g," "),l=Object.keys(r).filter(h=>!/^(pointerEvents|visibility|zIndex)$/.test(h)).map(h=>[i(h),u(a(h,n[h])),u(a(h,r[h]))]);return{when:{view:"When it scrolls into view",load:"When the page loads",hover:"When you point at it",loop:"All the time, on repeat",scroll:"Tied to the scroll position",state:"When its state changes",press:"When you press it",pointer:"When the cursor is near"}[e.trigger]||"When the page loads",changes:l,duration:e.trigger==="scroll"?null:e.duration?ee(e.duration):null,delay:e.delay?ee(e.delay):null,stagger:e.stagger?ee(e.stagger):null,easing:e.trigger==="scroll"?null:e.easing,feels:e.trigger==="scroll"?null:Le(e.easing)}}var lt=e=>e.iterations===1/0||e.iterations===-1,ct=e=>Math.max(1,Math.round(e.duration||600)),ut=e=>e.frames.map(n=>({...Object.fromEntries(D(n)),...n.offset!=null&&e.frames.length>2&&{offset:Math.round(n.offset*1e3)/1e3}})),Be=e=>`const frames = [
${ut(e).map(n=>`  ${w(n)},`).join(`
`)}
];`,Ye=e=>`const timing = { duration: ${e.trigger==="scroll"?1e3:ct(e)}, easing: ${JSON.stringify(e.trigger==="scroll"?"linear":e.easing||"ease")}${e.delay&&e.trigger!=="scroll"?`, delay: ${Math.round(e.delay)}`:""}, ${lt(e)?`iterations: Infinity${e.direction&&e.direction!=="normal"?`, direction: "${e.direction}"`:""}`:'fill: "both"'} };`,ht=e=>e.pseudo?`, pseudoElement: "${e.pseudo}"`:"";function $e(e){let n=e.onChild?"el.firstElementChild || el":"el",r=`{ ...timing${e.stagger?`, delay: ${Math.round(e.delay||0)} + i * ${Math.round(e.stagger)}`:""}${ht(e)} }`;if(e.trigger==="hover"||e.trigger==="press"){let[c,a]=e.trigger==="hover"?["mouseenter",["mouseleave"]]:["pointerdown",["pointerup","pointerleave"]];return`const move = (${n}).animate(frames, ${r});
move.pause();
el.addEventListener("${c}", () => { move.playbackRate = 1; move.play(); });
${a.map(u=>`el.addEventListener("${u}", () => { move.playbackRate = -1; move.play(); });`).join(`
`)}`}return e.trigger==="scroll"?`const move = el.animate(frames, timing);
move.pause();
const follow = () => {
  const box = el.getBoundingClientRect();
  const seen = (innerHeight - box.top) / (innerHeight + box.height);
  move.currentTime = Math.min(1, Math.max(0, seen)) * 1000;
};
addEventListener("scroll", follow, { passive: true });
follow();`:e.trigger==="state"?`el.addEventListener("click", () => el.animate(frames, ${r}));`:e.trigger==="view"?`const move = el.animate(frames, ${r});
move.pause();
new IntersectionObserver(([entry], seen) => {
  if (entry.isIntersecting) { move.play(); seen.disconnect(); }
}, { threshold: 0.2 }).observe(el);`:`el.animate(frames, ${r});`}var ae=(e,n)=>e.split(`
`).map(r=>r&&" ".repeat(n)+r).join(`
`);function It(e){let n=ce(e);return A[e.id]&&!e.frames?.length?A[e.id].js||"":/^(count-up|typewriter)$/.test(e.id)?st(e):e.frames?.length?`${Be(e)}
${Ye(e)}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".${n}").forEach((el${e.stagger?", i":""}) => {
${ae($e(e),4)}
  });
}`:""}function Ft(e){let n=Oe(e.id),r=/^(count-up|typewriter)$/.test(e.id),c=A[e.id]&&!e.frames?.length?A[e.id]:null;if(c)return`import { useEffect } from "react";

const css = \`
${c.css.replace(/`/g,"\\`")}
\`;

export function ${n}({ children }) {
${c.js?`  useEffect(() => {
${ae(c.js.replace(/^import .*\n+/gm,""),4)}
  }, []);

`:""}  return (
    <>
      <style>{css}</style>
${c.jsx||"      {children}"}
    </>
  );
}`.replace(c.js?"\0":`import { useEffect } from "react";

`,"").replace(/^/,(c.js?.match(/^import .*$/gm)||[]).map(u=>`${u}
`).join(""));if(r)return e.id==="count-up"?`import { useEffect, useRef } from "react";

export function CountUp({ to = ${parseFloat((e.numbers?.[1]||"100").replace(/[^\d.]/g,""))||100}, duration = ${e.duration||1500} }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let frame;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = Math.round(to * (1 - (1 - p) ** 3)).toLocaleString();
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    seen.observe(el);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [to, duration]);

  return <span ref={ref}>{to.toLocaleString()}</span>;
}`:`import { useEffect, useState } from "react";

export function Typewriter({ text, speed = ${Math.max(20,Math.round((e.duration||1500)/30))} }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= text.length) return;
    const timer = setTimeout(() => setShown(shown + 1), speed);
    return () => clearTimeout(timer);
  }, [shown, text, speed]);

  return <span aria-label={text}>{text.slice(0, shown)}</span>;
}`;let a=e.stagger>0;return`import { useEffect, useRef } from "react";

${Be(e)}
${Ye(e)}

export function ${n}({ children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
${a?`    // Each direct child plays one after another.
    [...ref.current.children].forEach((el, i) => {
${ae($e(e),6)}
    });`:`    const el = ref.current;
${ae($e(e),4)}`}${e.trigger==="scroll"?`
    return () => removeEventListener("scroll", follow);`:""}
  }, []);

  return <div ref={ref} {...props}>{children}</div>;
}`}var dt=e=>`import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

export function CountUp({ to = ${parseFloat((e.numbers?.[1]||"100").replace(/[^\d.]/g,""))||100} }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });

  useEffect(() => {
    if (!seen) return;
    const run = animate(0, to, {
      duration: ${S(e.duration||1500)},
      ease: "easeOut",
      onUpdate: (v) => { ref.current.textContent = Math.round(v).toLocaleString(); },
    });
    return () => run.stop();
  }, [seen, to]);

  return <span ref={ref}>0</span>;
}`,je={html:'<canvas class="scene" aria-hidden="true"></canvas>',css:`/* Put it first inside the section it should fill. */
.scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}
/* The section around it. */
:has(> .scene) {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
}`,js:`// 24 colours, six across and four down. They come from your recording of the scene.
const colours = "COLOURS_HERE".split(" ");

const canvas = document.querySelector(".scene");
const gl = canvas.getContext("webgl");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
const fragment = \`
  precision highp float;
  uniform sampler2D map;
  uniform vec2 size, mouse;
  uniform float time;
  void main() {
    vec2 uv = gl_FragCoord.xy / size;
    uv.y = 1.0 - uv.y;
    uv += vec2(sin(time * 0.6 + uv.y * 5.0), cos(time * 0.5 + uv.x * 5.0)) * 0.05;
    uv += (mouse - 0.5) * 0.06;
    vec3 colour = vec3(0.0);
    float total = 0.0;
    for (int y = 0; y < 4; y++) for (int x = 0; x < 6; x++) {
      vec2 spot = (vec2(float(x), float(y)) + 0.5) / vec2(6.0, 4.0);
      vec2 away = (uv - spot) * vec2(6.0, 4.0);
      float near = exp(-dot(away, away) * 1.2);
      colour += texture2D(map, spot).rgb * near;
      total += near;
    }
    gl_FragColor = vec4(colour / total, 1.0);
  }\`;

const program = gl.createProgram();
for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  gl.attachShader(program, shader);
}
gl.bindAttribLocation(program, 0, "p");
gl.linkProgram(program);
gl.useProgram(program);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

const pixels = new Uint8Array(colours.flatMap((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).concat(255)));
gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 6, 4, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);

const where = (name) => gl.getUniformLocation(program, name);
const size = where("size"), mouse = where("mouse"), time = where("time");
const goal = { x: 0.5, y: 0.5 }, now = { x: 0.5, y: 0.5 };
addEventListener("pointermove", (e) => { goal.x = e.clientX / innerWidth; goal.y = e.clientY / innerHeight; });

const draw = (t) => {
  if (!canvas.isConnected) return;
  const ratio = 0.5; // soft colours do not need every pixel
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  gl.viewport(0, 0, canvas.width, canvas.height);
  now.x += (goal.x - now.x) * 0.06;
  now.y += (goal.y - now.y) * 0.06;
  gl.uniform2f(size, canvas.width, canvas.height);
  gl.uniform2f(mouse, now.x, now.y);
  gl.uniform1f(time, t / 1000);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (!calm) requestAnimationFrame(draw);
};
requestAnimationFrame(draw);`,jsx:`      <canvas className="scene" aria-hidden="true" />
      {children}`},A={"webgl-scene":je,"canvas-scene":je,"video-loop":{html:'<video class="film" src="your-film.mp4" poster="your-poster.webp" autoplay muted loop playsinline></video>',css:`.film {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}`,js:`// Save data and battery: play it only while it is on screen.
const film = document.querySelector(".film");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (calm) film.pause();
else new IntersectionObserver(([e]) => (e.isIntersecting ? film.play().catch(() => {}) : film.pause()), { threshold: 0.2 }).observe(film);`,jsx:'      <video className="film" src="your-film.mp4" poster="your-poster.webp" autoPlay muted loop playsInline />'},pin:{html:`<section class="pin">
  <div class="pin-inner">
    <h2>This stays while you scroll</h2>
  </div>
</section>`,css:`/* The outer box sets how long it stays. */
.pin { height: 250vh; }
.pin-inner { position: sticky; top: 0; height: 100vh; display: grid; place-items: center; }`,js:`// Gives you --progress from 0 to 1 while the section is pinned.
const pin = document.querySelector(".pin");
const follow = () => {
  const box = pin.getBoundingClientRect();
  const p = -box.top / (box.height - innerHeight);
  pin.style.setProperty("--progress", Math.min(1, Math.max(0, p)));
};
addEventListener("scroll", follow, { passive: true });
follow();`,jsx:`      <section className="pin">
        <div className="pin-inner">{children}</div>
      </section>`,gsap:`gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.create({
  trigger: ".pin-inner",
  start: "top top",
  end: "+=150%",
  pin: true,
  scrub: true
});`,motion:`import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Pin({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  return (
    <section ref={ref} style={{ height: "250vh" }}>
      <motion.div style={{ scale, position: "sticky", top: 0, height: "100vh" }}>{children}</motion.div>
    </section>
  );
}`},"smooth-scroll":{html:`<main>
  <section style="height: 120vh">Scroll down</section>
  <section style="height: 120vh">Keep going</section>
</main>`,css:`/* The browser version: only jumps to links glide. */
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}`,js:`import Lenis from "lenis"; // npm install lenis

const lenis = new Lenis();
const frame = (time) => {
  lenis.raf(time);
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);`,gsap:`import Lenis from "lenis";

const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);`,motion:`import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis();
    const update = ({ timestamp }) => lenis.raf(timestamp);
    frame.update(update, true);
    return () => { cancelFrame(update); lenis.destroy(); };
  }, []);
  return null;
}`},magnetic:{html:'<button class="magnetic" type="button">Come closer</button>',css:`.magnetic {
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}`,js:`// strength: how far it leans, as a share of the distance.
const strength = 0.35;

if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left - box.width / 2) * strength;
      const y = (e.clientY - box.top - box.height / 2) * strength;
      el.style.transform = \`translate(\${x}px, \${y}px)\`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}`,jsx:'      <button type="button" className="magnetic">{children}</button>',gsap:`document.querySelectorAll(".magnetic").forEach((el) => {
  const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
  const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
  el.addEventListener("pointermove", (e) => {
    const box = el.getBoundingClientRect();
    x((e.clientX - box.left - box.width / 2) * 0.35);
    y((e.clientY - box.top - box.height / 2) * 0.35);
  });
  el.addEventListener("pointerleave", () => { x(0); y(0); });
});`,motion:`import { motion, useMotionValue, useSpring } from "motion/react";

export function Magnetic({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 200, damping: 15 };
  return (
    <motion.button
      style={{ x: useSpring(x, spring), y: useSpring(y, spring) }}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.35);
        y.set((e.clientY - box.top - box.height / 2) * 0.35);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.button>
  );
}`},"custom-cursor":{html:'<div class="cursor" aria-hidden="true"></div>',css:`.cursor {
  position: fixed;
  inset: 0 auto auto 0;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border-radius: 50%;
  background: #171717;
  pointer-events: none;
  z-index: 1000;
}
@media (hover: none) { .cursor { display: none; } }`,js:`const dot = document.querySelector(".cursor");
const to = { x: 0, y: 0 };
const now = { x: 0, y: 0 };
addEventListener("pointermove", (e) => { to.x = e.clientX; to.y = e.clientY; });

// 0.18 is how much of the gap it closes on each frame. Higher is tighter.
const follow = () => {
  now.x += (to.x - now.x) * 0.18;
  now.y += (to.y - now.y) * 0.18;
  dot.style.transform = \`translate(\${now.x}px, \${now.y}px)\`;
  requestAnimationFrame(follow);
};
follow();`,jsx:'      <div className="cursor" aria-hidden="true" />',gsap:`const x = gsap.quickTo(".cursor", "x", { duration: 0.4, ease: "power3" });
const y = gsap.quickTo(".cursor", "y", { duration: 0.4, ease: "power3" });
addEventListener("pointermove", (e) => { x(e.clientX); y(e.clientY); });`,motion:`import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = { stiffness: 400, damping: 30 };
  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 10); y.set(e.clientY - 10); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);
  return <motion.div className="cursor" style={{ x: useSpring(x, spring), y: useSpring(y, spring) }} />;
}`},"page-transition":{html:`<main class="page">
  <h1>First page</h1>
  <a href="./next.html">Go to the next page</a>
</main>`,css:`/* Put this on both pages. Browsers without support simply switch pages. */
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: page-out 0.25s ease-in both; }
::view-transition-new(root) { animation: page-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes page-out { to { opacity: 0; transform: translateY(-12px); } }
@keyframes page-in { from { opacity: 0; transform: translateY(12px); } }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
}`,js:`// For apps that change the page without a reload.
function changePage(update) {
  if (!document.startViewTransition) return update();
  return document.startViewTransition(update);
}

// Example: changePage(() => { document.querySelector(".page").innerHTML = nextPage; });`,jsx:'      <main className="page">{children}</main>',gsap:`// Fade out, load the next page, and let its own intro play there.
document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (link.origin !== location.origin || link.target) return;
    e.preventDefault();
    gsap.to("main", { autoAlpha: 0, y: -12, duration: 0.25, onComplete: () => { location.href = link.href; } });
  });
});
gsap.from("main", { autoAlpha: 0, y: 12, duration: 0.4, ease: "power3.out" });`,motion:`import { AnimatePresence, motion } from "motion/react";

// path: the current route, for example from your router.
export function PageTransition({ path, children }) {
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={path}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}`},lottie:{html:'<div class="lottie" data-src="animation.json"></div>',css:".lottie { width: 100%; max-width: 480px; aspect-ratio: 1; }",js:`import lottie from "lottie-web"; // npm install lottie-web

document.querySelectorAll(".lottie").forEach((el) => {
  lottie.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: true, path: el.dataset.src });
});`,jsx:'      <div className="lottie" data-src="/animation.json" />'}};var pt=/^(system-ui|-apple-system|blinkmacsystemfont|ui-sans-serif|ui-serif|ui-monospace|sans-serif|serif|monospace|segoe ui|arial|helvetica|helvetica neue|times|times new roman|georgia|courier|courier new|verdana|tahoma|trebuchet ms|menlo|monaco|consolas|sfmono-regular|sf mono|sf pro.*|roboto mono)$/i,gt=[[/s[öo]hne mono|berkeley|gt america mono|suisse.*mono|abc.*mono|ibm plex mono|sf mono|operator/i,"JetBrains Mono"],[/s[öo]hne|untitled sans|suisse|haas|neue montreal|helvetica now|aeonik|unica|akkurat|graphik|favorit|haffer|matter|saans|inter display|sf pro|abc diatype/i,"Inter"],[/circular|cera|gilroy|product sans|google sans|geomanist|sofia pro|euclid|airbnb cereal|brown/i,"Figtree"],[/avenir|nunito|proxima|gotham|montserrat|metropolis|campton|centra/i,"Montserrat"],[/gt walsheim|roobert|basier|ttnorms|tt norms|satoshi|general sans|cabinet|clash|switzer|uncut/i,"Plus Jakarta Sans"],[/tiempos|canela|domaine|publico|lyon|chronicle|freight text|ogg|signifier|reckless|copernicus|gt super|gt sectra|recoleta|cooper|editorial new|ivy|financier|styrene b serif/i,"Newsreader"],[/styrene|gt america|national|founders|maison|calibre|agrandir|monument|druk|knockout|obviously/i,"Archivo"],[/geist/i,"Geist"],[/mono|code/i,"JetBrains Mono"],[/serif/i,"Source Serif 4"]],Te=new Set,jt=e=>{Te=new Set(e.split("|").map(n=>n.toLowerCase()))},ft=e=>e.replace(/^__|_[0-9a-f]{6}$|_Fallback.*$/gi,"").replace(/[\s_-]?(variable|vf|var|web|webfont|website|fallback)$/i,"").replace(/_/g," ").replace(/([a-z])([A-Z][a-z])/g,"$1 $2").trim();function ue(e){let n=ft(e);if(pt.test(n))return{name:n,licence:"system",use:n,note:"Already on most devices."};if(Te.has(n.toLowerCase()))return{name:n,licence:"free",use:n,note:"Free on Google Fonts."};let r=n.replace(/\s(sans|text|display|regular|medium|roman)$/i,"");if(Te.has(r.toLowerCase()))return{name:n,licence:"free",use:r,note:`Free on Google Fonts as ${r}.`};let c=gt.find(([a])=>a.test(n));return{name:n,licence:"licensed",use:c?c[1]:"Inter",note:`Not on Google Fonts, so it probably needs a licence. ${c?c[1]:"Inter"} is a free font with a similar feel.`}}var C=(e,n=0)=>{let r=10**n;return Math.round(e*r)/r||0};function Ot(e){let n=y(e.canvas)||{r:255,g:255,b:255,a:1},r=[];for(let t of e.colours){let s=y(t.v);if(!s||s.a<.06)continue;let d=s.a<1?R(s,n):s,f=r.find(b=>j(b.c,d)<.022);if(f){for(let b of["bg","text","head","border","action","icon","uses"])f[b]+=t[b];t.uses>f.top&&(f.c=d,f.top=t.uses)}else r.push({c:d,top:t.uses,bg:t.bg,text:t.text,head:t.head||0,border:t.border,action:t.action,icon:t.icon,uses:t.uses})}let c=t=>r.reduce((s,d)=>s+d[t],0)||1,a={bg:c("bg"),text:c("text"),border:c("border")},u=new Set,i=new Set,l=[],p=t=>F(t.c).c,h=(t,s,d)=>{if(!t||i.has(t))return null;i.add(t);let f=s,b=2;for(;l.some(V=>V.token===f);)f=`${s}-${b++}`;let T=ze(t.c,u);u.add(T);let x={hex:O(t.c),name:T,token:f,role:d,word:Ee(t.c),share:C(t.bg/a.bg*100,1),uses:t.uses};return l.push(x),x},g=(t,s=()=>!0)=>r.filter(d=>!i.has(d)&&d[t]>0&&s(d)).sort((d,f)=>f[t]-d[t]),m=r.filter(t=>j(t.c,n)<.022)[0]||g("bg")[0],z=h(m,"background","Page background"),q=((t,s,d=()=>!0)=>{let f=g(t,d),b=f[0]?.[t]||0;return f.filter(T=>T[t]>=b*s).sort((T,x)=>$(x.c,n)-$(T.c,n))[0]})("text",.3,t=>$(t.c,n)>4)||g("text")[0],P=g("action").sort((t,s)=>Math.sqrt(s.action)*$(s.c,n)-Math.sqrt(t.action)*$(t.c,n)),k=P.filter(t=>p(t)>.05),M=k[0]&&k[0].action>=(P[0]?.action||0)*.25?k[0]:P.filter(t=>j(t.c,n)>.1)[0],pe=M&&M!==q?h(M,"primary","Main buttons and actions"):null;h(q,pe?"text":"primary",pe?"Headings and main text":M===q?"Main text and main buttons":"Headings and main text");let Se=r.filter(t=>t.head>0),_e=Math.max(0,...Se.map(t=>t.head)),ne=Se.filter(t=>t.head>=_e*.3).sort((t,s)=>$(s.c,n)-$(t.c,n))[0];ne?.head>0&&!i.has(ne)&&$(ne.c,n)>3&&(h(ne,"heading","Headlines"),l.find(t=>t.role==="Headings and main text")&&(l.find(t=>t.role==="Headings and main text").role="Main text"));for(let t of g("text",s=>p(s)<.05&&s.text/a.text>.02&&$(s.c,n)>1.8).slice(0,2))h(t,"text-muted","Secondary text");let Ge=F(n).l,oe=Ge>.6,We=t=>oe?F(t.c).l>.86:F(t.c).l<.42;for(let t of g("bg",s=>s.bg/a.bg>.004&&p(s)<.05&&We(s)).slice(0,2))h(t,"surface","Cards and quiet sections");for(let t of g("bg",s=>s.bg/a.bg>.01&&p(s)<.06&&(oe?F(s.c).l<.42:F(s.c).l>.86)).slice(0,1))h(t,oe?"surface-dark":"surface-light",oe?"Dark sections":"Light sections");for(let t of g("border",s=>s.border/a.border>.12&&p(s)<.05).slice(0,1))h(t,"border","Borders and dividers");for(let t of r.filter(s=>!i.has(s)&&p(s)>.05&&(s.uses>1||s.bg/a.bg>.004)).sort((s,d)=>d.bg/a.bg+d.uses/300-s.bg/a.bg-s.uses/300).slice(0,5))h(t,"accent",t.bg/a.bg>.01?"Coloured sections and highlights":"Small accents");if(pe){let t=e.buttons.find(d=>{let f=y(d.facts.bg);return f&&j(R(f,n),M.c)<.03}),s=t&&y(t.facts.fg);if(s){let d=r.find(f=>j(f.c,R(s,M.c))<.022);d&&!i.has(d)?h(d,"on-primary","Text on main buttons"):l.onPrimary=O(R(s,M.c))}}let Ue=F(n).l<.45,ge=e.families.reduce((t,s)=>t+s.n,0)||1,X=[],Ve=[...e.type].map(t=>{let[s,,,,d]=t.v.split("|");return{size:+s,n:t.n,font:ue(d).name}}).filter(t=>t.n>3&&t.size<400).sort((t,s)=>s.size-t.size)[0]?.font,Je=e.families.map(t=>({...t,loud:ue(t.v).name===Ve})).sort((t,s)=>s.loud-t.loud||s.n-t.n);for(let t of Je){let s=ue(t.v);if(t.n/ge<.004&&!t.loud&&X.length)continue;let d=X.find(f=>f.name===s.name);if(d){d.share+=t.n/ge;continue}X.length<4&&X.push({...s,share:t.n/ge,stack:t.stack,weights:Object.entries(t.weights).sort((f,b)=>b[1]-f[1]).map(f=>+f[0]).filter((f,b)=>b<6).sort((f,b)=>f-b),features:t.features})}X.sort((t,s)=>s.share-t.share);let N=new Map;for(let t of e.type){let[s,d,f,b,T]=t.v.split("|"),x=+s;if(x<9||x>400)continue;let V={size:x,weight:+d,line:f==="normal"?1.2:+f,spacing:+b,font:ue(T).name,tag:t.tag,sample:t.sample,n:t.n,up:t.up},ie=Math.round(x);(!N.has(ie)||N.get(ie).n<V.n*(/^h\d/.test(t.tag)?3:1))&&N.set(ie,{...V,n:Math.max(V.n,N.get(ie)?.n||0)})}let L=[...N.values()].sort((t,s)=>s.size-t.size),Y=[...L].filter(t=>t.size>=13&&t.size<=21).sort((t,s)=>s.n-t.n)[0]||L[L.length-1],H=L.filter(t=>t.size>(Y?.size||16)+1),Ze=L.filter(t=>Y&&t.size<Y.size-.4),_=[...H].sort((t,s)=>/^h\d/.test(s.tag)-/^h\d/.test(t.tag)||s.n-t.n).slice(0,6).sort((t,s)=>s.size-t.size);H[0]&&!_.includes(H[0])&&H[0].n>3&&(_[0]=H[0]);let Ke={1:["heading"],2:["display","heading"],3:["display","heading","subheading"],4:["display","heading-lg","heading","subheading"],5:["display","heading-lg","heading","heading-sm","subheading"],6:["display","heading-xl","heading-lg","heading","heading-sm","subheading"]}[_.length]||[];L=[..._.map((t,s)=>({...t,name:Ke[s]})),...Y?[{...Y,name:"body"}]:[],...Ze.sort((t,s)=>s.n-t.n).slice(0,2).sort((t,s)=>s.size-t.size).map((t,s)=>({...t,name:["body-sm","caption"][s]}))];let fe=_[0]?.font;for(let t of X)t.role=/mono|code/i.test(t.name)?"Code and small labels":t.name===Y?.font?t.name===fe||!fe?"Everything":"Body text and interface":t.name===fe?"Headlines":"Supporting text";let me=e.space.filter(t=>t.n>2).slice(0,24),be=t=>me.filter(s=>s.v%t===0).reduce((s,d)=>s+d.n,0)/(me.reduce((s,d)=>s+d.n,0)||1),Qe=be(8)>.75?8:be(4)>.6?4:be(5)>.6?5:4,et=[...new Set(me.filter(t=>t.v%2===0||t.v%5===0).slice(0,14).map(t=>t.v))].sort((t,s)=>t-s).slice(0,12),Ae=e.radii.filter(t=>t.v<9999&&t.v<=80).slice(0,5).sort((t,s)=>t.v-s.v).map((t,s,d)=>({px:t.v,name:(d.length<4?["sm","md","lg"]:["xs","sm","md","lg","xl"])[s],on:Object.entries(t.on).sort((f,b)=>b[1]-f[1])[0]?.[0]||""})),Ce=e.radii.find(t=>t.v===9999);Ce&&Ae.push({px:9999,name:"full",on:Object.entries(Ce.on).sort((t,s)=>s[1]-t[1])[0]?.[0]||"buttons"});let G=t=>Math.max(0,...t.split(/,(?![^(]*\))/).map(s=>{let d=s.replace(/[a-z]+\([^)]*\)/,"").match(/-?[\d.]+(?=px)/g)||[];return Math.abs(+d[2]||0)})),tt=e.shadows.slice(0,5).sort((t,s)=>G(t.v)-G(s.v)).map((t,s,d)=>({css:t.v,on:t.on,name:G(t.v)===0?d.slice(0,s).some(f=>G(f.v)===0)?"ring-2":"ring":["sm","md","lg","xl","2xl"][s-d.filter(f=>G(f.v)===0).length]})),W=[];for(let t of e.borders||[]){let[s,d,f]=t.v.split("|"),b=y(f),T=C(+s,1);!b||W.length>3||W.some(x=>x.px===T&&x.style===d)||W.push({px:T,style:d,colour:O(b.a<1?R(b,n):b)})}W.sort((t,s)=>t.px-s.px).forEach((t,s,d)=>{t.name=d.length===1?"default":["thin","medium","thick","heavy"][s]});let ye=e.motion.filter(t=>t.duration&&t.trigger!=="scroll"&&t.iterations!==-1).sort((t,s)=>t.duration-s.duration),ve=new Map;for(let t of ye)t.easing&&ve.set(t.easing,(ve.get(t.easing)||0)+(t.uses||1));let nt=[...ve].sort((t,s)=>s[1]-t[1])[0]?.[0],I=[...new Set(ye.map(t=>Math.round(t.duration/10)*10))],ot=I.length?[["quick",I[0]],...I.length>2?[["base",I[I.length>>1]]]:[],...I.length>1?[["slow",I[I.length-1]]]:[]].map(([t,s])=>({name:t,duration:s,easing:ye.find(d=>Math.round(d.duration/10)*10===s)?.easing||nt||"ease"})):[],U={site:mt(e),host:e.host,url:e.url,title:e.title,favicon:e.favicon,dark:Ue,colours:l,onPrimary:l.onPrimary||l.find(t=>t.token==="on-primary")?.hex,fonts:X,scale:L,unit:Qe,spacing:et,radii:Ae,shadows:tt,borders:W,motionTokens:ot,motion:qe(e.motion,t=>t.id+t.trigger,t=>/colour|generic|fade|underline|transition/.test(t.id)&&t.trigger==="hover"?1:/generic|loop$|custom/.test(t.id)?2:3),looks:qe(e.looks,t=>t.id,t=>/gradient$|glow|aurora/.test(t.id)&&t.id!=="text-gradient"?5:2),buttons:e.buttons.map(t=>t.facts).filter((t,s,d)=>De(t)||!d.some(De)),inputs:e.inputs.map(t=>t.facts),cards:e.cards.map(t=>t.facts),layout:e.layout,breakpoints:e.breakpoints,sections:e.sections.map(t=>t.id!=="section"?t:e.motion.find(d=>d.id==="marquee"&&d.top>=t.top-4&&d.top<t.top+t.h&&t.h<420)?{...t,name:"Marquee strip"}:t),tech:e.tech,icons:e.icons,images:e.images,fontFiles:e.fontFiles||[],vars:e.vars,missed:e.missed,scanned:e.scanned};return U.summary=yt(U),U.rules=vt(U),U}var De=e=>(y(e.bg)?.a||0)>.04||!!e.border||/gradient/.test(e.image||""),qe=(e,n,r)=>{let c=new Map,a=[];for(let u of e){let i=n(u),l=c.get(i)||[];if(c.set(i,l),l.length<r(u)){let p={...u};l.push(p),a.push(p)}else l[l.length-1].uses=(l[l.length-1].uses||1)+(u.uses||1)}return a},mt=e=>{let n=(e.brand||"").trim();if(n&&n.length<32)return n;let r=e.title.split(/\s+[|–—·:-]\s+/);if(/^(localhost|\d+\.\d+)/.test(e.host)||!e.host)return r[0]||"This page";let c=e.host.split(".").slice(-2)[0];return r.find(a=>a.replace(/\W/g,"").toLowerCase().includes(c.replace(/\W/g,""))&&a.length<32)||c.replace(/^./,a=>a.toUpperCase())},E=(e,n)=>e.colours.find(r=>r.token===n),bt=e=>(e.scale[0]?.spacing||0)<=-.015;function yt(e){let n=E(e,"background"),r=E(e,"primary"),c=E(e,"text")||r,a=e.scale[0],u=e.colours.filter(g=>/^accent/.test(g.token)),i=parseFloat(e.buttons[0]?.radius)||0,l=[...new Set(u.map(g=>g.word))].filter(g=>g!==r?.word&&g!==c?.word).slice(0,2),p=e.buttons[0]&&parseFloat(e.buttons[0].radius)>=e.buttons[0].h/2-1,h=!e.shadows.some(g=>!/^ring/.test(g.name));return[`${e.dark?"A dark page":"A light page"} on ${n?.word||"white"} (${n?.hex}) with ${c?.word||"black"} text (${c?.hex}).`,r&&c!==r?`Main actions are ${r.word} (${r.hex})${l.length?`, with ${l.join(" and ")} used in small doses`:" and nothing else competes with it"}.`:`Buttons use the text colour, so ${l.length?`${l.join(" and ")} ${l.length>1?"stand":"stands"} out when ${l.length>1?"they appear":"it appears"}`:"the page stays almost colourless"}.`,a?`Headlines are ${a.font} at up to ${C(a.size)}px, weight ${a.weight}${bt(e)?", set tight":""}.`:"",`${p?"Buttons are pills":e.buttons[0]?i<1?"Buttons have square corners":`Buttons have ${C(i)}px corners`:e.radii[0]?`Corners are ${e.radii[0].px}px round`:"Corners are square"}, and surfaces are ${h?"flat, separated by colour and thin lines":"lifted with shadows"}.`].filter(Boolean).join(" ")}function vt(e){let n=E(e,"primary"),r=E(e,"text")||n,c=E(e,"background"),a=e.scale[0],u=e.buttons[0],i=[],l=[];if(n&&(i.push(`Use ${n.name} (${n.hex}) for the one main action in view.`),r&&$(y(n.hex),y(c.hex))<3&&l.push(`Do not set text in ${n.name} on the page background. The contrast is only ${C($(y(n.hex),y(c.hex)),1)}:1.`)),r&&r.hex!=="#000000"&&e.dark===!1&&l.push(`Do not swap the text colour for pure black. The site uses ${r.hex}.`),a&&i.push(`Set the largest headlines in ${a.font}, weight ${a.weight}, line height ${a.line}${a.spacing?`, letter spacing ${a.spacing}em`:""}.`),a&&a.weight<=500&&l.push("Do not make headlines bold. Size carries the weight here."),u){let h=parseFloat(u.radius)>=u.h/2-1;i.push(h?"Give buttons fully round ends.":`Give buttons a ${u.radius} corner.`),h&&l.push("Do not mix square buttons with the pill ones.")}e.shadows.some(h=>!/^ring/.test(h.name))?i.push(`Use the ${e.shadows.find(h=>!/^ring/.test(h.name)).name} shadow for raised ${e.shadows.find(h=>!/^ring/.test(h.name)).on}.`):l.push("Do not add drop shadows. Separate surfaces with colour or a thin line."),i.push(`Keep spacing on a ${e.unit}px step.`),e.colours.filter(h=>/^accent/.test(h.token)).length===0&&l.push("Do not add new accent colours.");let p=e.motionTokens[0];return p&&i.push(`Keep interface motion near ${p.duration} ms with ${p.easing}.`),{yes:i,no:l}}var he=e=>JSON.stringify(String(e)),Rt=e=>(e.licence==="system"?e.name:`'${e.use}'`)+(/mono/i.test(e.use)?", ui-monospace, monospace":/serif|newsreader/i.test(e.use)&&!/sans/i.test(e.use)?", Georgia, serif":", system-ui, sans-serif"),Bt=e=>e.role==="Headlines"?"display":/Code/.test(e.role)?"mono":e.role==="Supporting text"?"extra":"body",He=(e,n)=>e.fonts.find(r=>r.name===n)||e.fonts[0],Ne=e=>`${e}em`,te=e=>e.onPrimary&&!E(e,"on-primary")?e.onPrimary:null,wt=e=>e.px===9999?"9999px":`${e.px}px`;function Yt(e,{full:n=!0,motionLimit:r=14}={}){let c=E(e,"primary"),a=e.buttons[0],u=[];u.push("---","version: alpha",`name: ${he(e.site)}`,`description: ${he(e.summary)}`,"colors:");for(let i of e.colours)u.push(`  ${i.token}: "${i.hex}"`);te(e)&&u.push(`  on-primary: "${te(e)}"`),u.push("typography:");for(let i of e.scale)u.push(`  ${i.name}:`,`    fontFamily: ${he(He(e,i.font)?.use||i.font)}`,`    fontSize: ${C(i.size,1)}px`,`    fontWeight: ${i.weight}`,`    lineHeight: ${i.line}`,...i.spacing?[`    letterSpacing: ${Ne(i.spacing)}`]:[]);if(e.radii.length){u.push("rounded:");for(let i of e.radii)u.push(`  ${i.name}: ${wt(i)}`)}if(e.spacing.length&&(u.push("spacing:"),e.spacing.forEach(i=>u.push(`  "${i}": ${i}px`))),e.motionTokens.length){u.push("motion:");for(let i of e.motionTokens)u.push(`  ${i.name}:`,`    duration: ${i.duration}ms`,.../^(linear$|ease|steps|cubic)/.test(i.easing)?[`    timingFunction: ${he(i.easing)}`]:[])}if(a&&c&&y(a.bg)&&j(R(y(a.bg),y(E(e,"background").hex)),y(c.hex))<.03){let l=E(e,"on-primary")||te(e);u.push("components:","  button-primary:",'    backgroundColor: "{colors.primary}"',...l?['    textColor: "{colors.on-primary}"']:[],`    rounded: ${parseFloat(a.radius)>=a.h/2-1&&e.radii.some(p=>p.name==="full")?'"{rounded.full}"':/%/.test(a.radius)?"9999px":a.radius.split(" ")[0]}`,`    padding: ${a.padX}px`,`    height: ${a.h}px`)}if(u.push("---","",`# ${e.site}`,"",`Source: ${e.url}`,"","## Overview","",e.summary,""),e.sections.length&&n&&u.push(`The page runs in this order: ${e.sections.map(i=>i.name.toLowerCase()).filter((i,l,p)=>i!==p[l-1]).slice(0,14).join(", ")}.`,""),u.push("## Colors","",...e.colours.map(i=>`- **${i.name} (${i.hex})**, \`${i.token}\`: ${i.role}.${i.share>=1?` Covers about ${C(i.share)}% of painted area.`:""}`),""),n&&e.looks.some(i=>i.kind==="gradient")){u.push("Backgrounds seen on the page:","");for(let i of e.looks.filter(l=>l.kind==="gradient").slice(0,5))u.push(`- **${i.name}**: ${i.why[0]}`,"","  ```css",...i.css.split(`
`).map(l=>"  "+l),"  ```","")}if(u.push("## Typography","",...e.fonts.map(i=>`- **${i.name}** (${i.weights.join(", ")}): ${i.role.toLowerCase()}.${i.licence==="licensed"?` ${i.note}`:i.licence==="free"?" Free on Google Fonts.":""}`),""),n&&u.push("| Level | Font | Size | Weight | Line height | Letter spacing |","|---|---|---|---|---|---|",...e.scale.map(i=>`| ${i.name} | ${i.font} | ${C(i.size,1)}px | ${i.weight} | ${i.line} | ${i.spacing?Ne(i.spacing):"0"} |`),""),u.push("## Layout","",`- Content width: ${e.layout.width}px`,...e.layout.section?[`- Space above and below sections: about ${e.layout.section}px`]:[],...e.layout.gap?[`- Usual gap between items: ${e.layout.gap}px`]:[],...e.layout.pad?[`- Card padding: ${e.layout.pad}px`]:[],`- Base step: ${e.unit}px`,...e.breakpoints.length?[`- Breakpoints in the code: ${e.breakpoints.map(i=>i+"px").join(", ")}`]:[],""),u.push("## Elevation & Depth","",...e.shadows.length?e.shadows.map(i=>`- **${i.name}** (${i.on}): \`${i.css}\``):["The surfaces are flat. No shadows were found."],""),u.push("## Shapes","",...e.radii.length?e.radii.map(i=>`- **${i.name}**: ${i.px===9999?"fully round":i.px+"px"}${i.on?`, mostly on ${i.on}`:""}`):["Corners are square."],""),e.motion.length){u.push("## Motion & Micro-interaction","");for(let i of e.motion.slice(0,n?r:5)){let l=ke(i);u.push(`- **${i.name}** ${Re(i.on)?`on \u201C${i.on.slice(0,40).trim()}\u201D`:"on an element without text"}. ${l.when}.${l.changes.length?` ${l.changes.slice(0,3).map(([p,h,g])=>`${p} ${h} to ${g}`).join(", ")}.`:""}${l.duration?` ${i.guessTiming?"Timing not visible in the code; try":"Takes"} ${l.duration}, ${l.feels}.`:""}`)}u.push("","Turn all of this off when the visitor asks for reduced motion.","")}u.push("## Components","");for(let[i,l]of e.buttons.slice(0,n?4:2).entries())u.push(`### ${i&&e.buttons.slice(0,i).some(p=>p.name===l.name)?`${l.name} ${i+1}`:l.name}`,"",`Background \`${B(l.bg)}\`, text \`${B(l.fg)}\`, ${l.border?`border \`${l.border.replace(/rgba?\([^)]*\)/,B)}\``:"no border"}, corner \`${Me(l.radius)}\`, height ${l.h}px, side padding ${l.padX}px, text ${C(l.size,1)}px weight ${l.weight}.${l.shadow!=="none"?` Shadow \`${l.shadow}\`.`:""}`,"");if(e.cards[0]){let i=e.cards[0];u.push("### Card","",`Background \`${B(i.bg)}\`, ${i.border?`border \`${i.border.replace(/rgba?\([^)]*\)/,B)}\``:"no border"}, corner \`${Me(i.radius)}\`, padding ${i.pad}px, ${i.shadow!=="none"?`shadow \`${i.shadow}\``:"no shadow"}.`,"")}if(e.inputs[0]){let i=e.inputs[0];u.push("### Text field","",`Background \`${B(i.bg)}\`, ${i.border?`border \`${i.border.replace(/rgba?\([^)]*\)/,B)}\``:"no border"}, corner \`${Me(i.radius)}\`, height ${i.h}px.`,"")}return u.push("## Do's and Don'ts","",...e.rules.yes.map(i=>`- ${i}`),...e.rules.no.map(i=>`- ${i}`),""),u.join(`
`).replace(/\n{3,}/g,`

`)}var B=e=>{let n=y(e);return n?n.a<.01?"transparent":O(n):e},Me=e=>parseFloat(e)>200||/%/.test(e)?"fully round":e;function Dt(e){return`Build the page I describe below in this visual style. Use my content, not the content of the site the style came from.

${e.summary}

Colours
${e.colours.map(n=>`- ${n.token}: ${n.hex} (${n.role.toLowerCase()})`).join(`
`)}${te(e)?`
- on-primary: ${te(e)} (text on main buttons)`:""}

Type
${e.scale.map(n=>`- ${n.name}: ${He(e,n.font)?.use||n.font}, ${C(n.size)}px, weight ${n.weight}, line height ${n.line}${n.spacing?`, letter spacing ${n.spacing}em`:""}`).join(`
`)}

Shape and space
- Content width ${e.layout.width}px, ${e.unit}px spacing step${e.layout.section?`, about ${e.layout.section}px above and below each section`:""}
- Corners: ${e.radii.map(n=>`${n.px===9999?"fully round":n.px+"px"}${n.on?` on ${n.on}`:""}`).join(", ")||"square"}
- Shadows: ${e.shadows.length?e.shadows.slice(0,3).map(n=>n.css).join(" | "):"none"}
${e.motion.length?`
Motion
${e.motion.slice(0,8).map(n=>{let r=ke(n);return`- ${n.name}: ${r.when.toLowerCase()}${r.duration&&!n.guessTiming?`, ${r.duration}, ${n.easing}`:""}`}).join(`
`)}
- Respect prefers-reduced-motion.
`:""}
Rules
${[...e.rules.yes,...e.rules.no].map(n=>`- ${n}`).join(`
`)}

What I want built:
[describe your page here]
`}export{Ie as a,it as b,Pe as c,kt as d,Xe as e,J as f,ce as g,Ct as h,st as i,Et as j,zt as k,Re as l,ke as m,It as n,Ft as o,A as p,pt as q,jt as r,ue as s,C as t,Ot as u,E as v,Rt as w,Bt as x,He as y,Ne as z,te as A,wt as B,Yt as C,Dt as D};
