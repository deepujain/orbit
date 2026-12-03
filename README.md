# Orbit

Playful skins, motion and charts for any web page, and a recorder that films a narrated tour of it. Turn a skin on with a single attribute, and your page becomes soft glass, crayon paper, a zine sketchbook, ice-blue and deep-space nebula glass or the home of a cat. Record is an action rather than a skin, so it films the page in whichever skin is on.

Orbit was called playskin. Choices saved under the old name move to the new one the first time a page loads.

| Skin | What it does |
|---|---|
| **Aura** | Soft white glass by day, graphite by night. Cards catch a soft glow in their corners, buttons become pills, page titles get a violet-to-pink wash. |
| **Crayon** | Cream ruled paper by day, a green chalkboard in a wooden frame by night. Hand-drawn borders, handwriting headings, and doodles behind the page: bunting, drifting clouds, a rainbow and a slow snail. |
| **Whiskers** | A cat that lives in the whole window. It hops between your cards under real physics, rolls round buttons like wheels, chases a ball of yarn, naps, gets hungry and asks to be fed. Tap it for a trick; double-tap for its trick panel. |
| **Sketchbook** | Cream paper and black ink with mustard and cobalt, like an illustrated zine. Brush-script titles with a yellow swash, handwritten captions, ink-outlined cards with a flat sticker shadow, and posters where hand-drawn people stand in front of huge yellow letters. Night is a navy page where the posters stay paper. It also works on one wrapper element, so a single section of a page can wear it. |
| **Nebula** | Frosted ice-blue glass by day, deep-space navy by night, lit by violet and electric-blue glows. Panels sit a little above the page and catch a glow in their corner, fields are pressed in, page titles get a blue-to-violet wash, the nav is an indigo capsule rail of glowing icons with the current one on a lifted square, and big numbers are drawn thin in electric blue. |

Every skin follows light and dark mode (a `dark` class on `<html>`), respect `prefers-reduced-motion`, and step aside in forced-colors mode.

## Screenshots

The same demo page in each skin, light on the left and dark on the right. The round Record button in the corner films a narrated tour of it.

### Aura

<p>
  <img src="docs/aura-light.png" alt="Aura skin in light mode: white glass cards with soft coloured glows and pill buttons" width="49%">
  <img src="docs/aura-dark.png" alt="Aura skin in dark mode: graphite glass cards with coloured glows in their corners" width="49%">
</p>

### Crayon

<p>
  <img src="docs/crayon-light.png" alt="Crayon skin in light mode: ruled cream paper, hand-drawn cards, bunting, clouds, a rainbow and a snail" width="49%">
  <img src="docs/crayon-dark.png" alt="Crayon skin in dark mode: a green chalkboard in a wooden frame with chalk doodles" width="49%">
</p>

### Whiskers

<p>
  <img src="docs/whiskers-light.png" alt="Whiskers skin in light mode: the cat on the floor of the page, its ball of yarn on a button and a toy mouse on a card" width="49%">
  <img src="docs/whiskers-dark.png" alt="Whiskers skin in dark mode: the cat on a dark grid page, with its yarn and a toy mouse on the cards" width="49%">
</p>

### Sketchbook

<p>
  <img src="art/sketchbook/walk.webp" alt="Sketchbook drawing: four friends walking and laughing together" width="32%">
  <img src="art/sketchbook/ride.webp" alt="Sketchbook drawing: a girl on a bike with a flower basket and a friend on a skateboard" width="32%">
  <img src="art/sketchbook/talk.webp" alt="Sketchbook drawing: two friends sharing chai on a brick wall, one holding a book" width="32%">
</p>

### The example app

<p>
  <img src="docs/example-dashboard.png" alt="The example app's dashboard in Aura: four number cards with sparklines and a week of oil produced as columns, the best day raised" width="49%">
  <img src="docs/example-production.png" alt="The example app's Production page in Crayon dark: a chalkboard with a headline number and a month calendar of barrels each day" width="49%">
</p>

## Try it

Run `npm start` and open the address it prints (http://localhost:5173/example/). The example app in `example/`, also called Orbit, is a small control room for an offshore oil rig, with cards, charts, tabs, a form, its own dropdowns, a side menu that opens when you point at it, and every button style. It shows each chart type `orbit/charts` draws once, on made-up rig numbers: a few on the dashboard, a few to each of its Production, Wells, Drilling, Safety, Supply and Costs pages, and the rest on its Motion page, which plays every effect `motion.css` has. Pick a skin in its top bar and switch light and dark with the button beside it. It marks its parts the way [How your page is read](#how-your-page-is-read) describes and redraws the page on every navigation, so it also shows each skin keeping up with an app that re-renders. Its top bar has a Record button that films a narrated tour of the page you are on, in whichever skin is on. `index.html` is a one-page demo of the same skins.

## Use it on any page

No build step is needed. Add the stylesheet and set the attribute:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/deepujain/orbit/themes/aura.css">
<html data-orbit="aura">
```

Crayon's doodles and the Whiskers cat need a little JavaScript, which `createOrbit` runs for you:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/deepujain/orbit/themes/crayon.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/deepujain/orbit/themes/whiskers.css">
<script type="module">
  import { createOrbit } from "https://cdn.jsdelivr.net/gh/deepujain/orbit/src/index.js";
  const skin = createOrbit();   // applies the visitor's saved skin
  skin.set("whiskers");            // or "aura", "crayon", or null for your own look
</script>
```

## Use it with npm

```bash
npm install github:deepujain/orbit
```

```js
import "orbit/aura.css";
import "orbit/crayon.css";
import "orbit/whiskers.css";
import "orbit/sketchbook.css";
import "orbit/nebula.css";
import { setTheme } from "orbit";

setTheme("crayon");
```

### React and Next.js

```jsx
import { useOrbit } from "orbit/react";

export function SkinPicker() {
  const [skin, setSkin] = useOrbit();
  return (
    <select value={skin ?? ""} onChange={(e) => setSkin(e.target.value || null)}>
      <option value="">Plain</option>
      <option value="aura">Aura</option>
      <option value="crayon">Crayon</option>
      <option value="whiskers">Whiskers</option>
      <option value="sketchbook">Sketchbook</option>
      <option value="nebula">Nebula</option>
    </select>
  );
}
```

### Record a narrated tour

Record is an action, not a skin, so the video shows your page in whichever skin is on. Give it a script for the page you are on. Each step names a heading on the page (or a CSS selector as `target`) and the line to say. `voice` is optional: return audio for a line, from any text-to-speech you run, and it goes into the video. Without it the lines show as captions.

```js
import "orbit/record.css";
import { startRecord } from "orbit/record";

const scripts = {
  home: { title: "Home tour", steps: [
    { heading: "Dashboard", say: "This is the dashboard. It shows today's orders." },
    { heading: "Revenue", say: "Revenue is the sum of paid orders this month." },
    { heading: "Settings", press: '[data-tab="settings"][aria-pressed="false"]', say: "Settings hold the rules." },
  ]},
};
startRecord({
  script: () => scripts[location.pathname.slice(1) || "home"] || null,
  intro: [{ target: ".logo", say: "Acme helps shops sell online." }],
  voice: async (text) => (await fetch("/tts", { method: "POST", body: text })).arrayBuffer(),
});
```

That adds a floating Record button on every page with a script. To use your own button instead, pass `button: false`, call `start()` from it, mark it `data-record-hide` so it stays out of the video, and follow `onChange({ available, busy, recording })` to show or label it.

A step's `press` clicks a control before its line, and the tour presses it back at the end. Chrome and Edge record the tab; the browser asks once to share it. Esc stops early.

`<OrbitRoot />` applies the saved skin without any picker. To avoid a flash of the plain look on load, put the output of `bootScript()` in an inline `<script>` in `<head>`.

## How your page is read

The skins repaint the colour variables that Tailwind and shadcn/ui sites already use: `--background`, `--foreground`, `--card`, `--primary`, `--muted`, `--border`, `--ring` and the rest, each an HSL triple such as `240 10% 4%`. A site built that way changes colour everywhere with no other work. Any other site can define the same variables.

A few markers let a skin restyle specific parts:

| Marker | Used for |
|---|---|
| `data-card` | Cards: glass in Aura, hand-drawn in Crayon, ink-outlined stickers in Sketchbook, platforms for the cat |
| `data-card-title` | Card titles |
| `data-stat` | A big headline number: drawn thin in electric blue in Nebula |
| `data-button="default"`, `"outline"`, `"secondary"`, `"ghost"`, `"destructive"`, `"link"` | Buttons and their variants |
| `data-topbar` | The top bar: frosted glass in Aura; a rainbow edge and bunting in Crayon |
| `data-brand` | Your logo link, where Crayon's paper plane takes off |
| `data-wordmark` | Your name in the top bar: tight in Aura; each letter its own crayon colour in Crayon |
| `data-nav` | A row of nav links; mark the current one with `aria-current="page"`. Each icon gets its own colour and the current one a pill in Aura; hand-written and circled in Crayon; an indigo capsule rail of glowing icons in Nebula |
| `data-theme-toggle` | Your light and dark button; Crayon swaps its face for a sun and a moon |
| `data-orbit-floor` | An element whose top edge is the cat's floor, such as a bottom tab bar |
| `data-orbit-ignore` | Anything the cat should never walk on |
| `data-cat-chart` | Charts the cat plays with |
| `data-record-hide` | Anything Record should keep out of its video, such as your own Record button |

Dark mode follows `class="dark"` or `data-theme="dark"` on `<html>`, whichever your app uses.

Headings, `main`, form fields, menus (`role="menu"`, `role="listbox"`) and tabs (`role="tab"`) are styled with no markers.

## API

### `createOrbit(options)`

Keeps the attribute on `<html>` in step with the chosen skin and runs each skin's effects. Returns `{ get, set, subscribe, destroy }`.

| Option | Default | Meaning |
|---|---|---|
| `themes` | `["aura", "crayon", "whiskers", "sketchbook", "nebula"]` | Skins that may be turned on |
| `storageKey` | `"orbit"` | `localStorage` key for the visitor's choice; `null` to not save it |
| `attribute` | `"data-orbit"` | Attribute set on the root element |
| `root` | `document.documentElement` | Element that carries the attribute |
| `effects` | `true` | Set `false` to run Crayon's drawings and the cat yourself |
| `crayon` | `{}` | Options passed to `startCrayon` |
| `whiskers` | `{}` | Options passed to `startWhiskers` |

`setTheme(name)` and `getTheme()` do the same with the default options. `bootScript(options)` returns the no-flash script text.

### `startWhiskers(options)` from `orbit/whiskers`

Brings out the cat. It shows while `show()` returns true (by default, while the skin is `"whiskers"`) and leaves when it returns false. Options: `floor` and `ignore` (CSS selectors), `storage` (prefix for its saved name and hunger, default `"orbit.cat"`), `global` (window property for its controls, default `"orbitCat"`), `meow` (URL of its meow recording), `music` (an object whose `on` is true while page music plays), `reducedMotion` (a function).

An app can make the cat its own:

| Option | Default | What it does |
|---|---|---|
| `scenes` | `[]` | Functions that each return a scene for the current page (its ledges, boxes and floor) or null. The first that answers is used. |
| `room` | `true` | Play in the whole window when no scene answers. Set `false` to keep the cat to your scenes. |
| `pet` | `true` | Give it a name and hunger, and a food bowl in its panel. |
| `label` | | What screen readers hear for the cat. |
| `jokes` | built in | The lines it says when tapped. |
| `aloud` | `false` | Speak its lines while `music.on` is true. |
| `slide` | `false` | Shoved boxes slide sideways and settle back, instead of only bumping up. |
| `follow` | `false` | Scroll the cat back into view when it leaves the window. |
| `game` | `null` | A game module (rules, foes, levels) for the cat to play. |
| `line`, `read`, `home` | | Where its speech bubble points, the text it reads out, and its home spot. |

`orbit/whiskers/physics` holds the cat's physics on its own, for games and tests.

### `startRecord(options)` from `orbit/record`

Starts the Record action, in any skin. Its button shows while the page has a script and `show()` returns true (always, by default). Options: `script` (a function returning `{ title, steps }` for the current page, or null), `intro` (steps that lead every script), `voice` (async text to an `ArrayBuffer` of audio), `button` (`false` to draw none and call `start()` from your own), `headings` (where heading steps look, default `main h1, main h2, main h3`), `sectionOf` (the part to ring for a heading), `offset` (pixels left above a part when scrolling to it), `label`, `onChange({ available, busy, recording })`, and `onMessage(text, tone)`. Returns `{ refresh, start, stop, running, available, destroy }`; call `refresh()` after the page changes. Colours come from `--orbit-record-accent`, `-surface`, `-ink` and `-line`, or the variables above.

### `mountCrayonDoodles(target)` from `orbit/crayon-doodles`

Adds Crayon's doodles to `target` (default `document.body`) and returns a function that removes them. `crayon.css` shows them only while the Crayon skin is on.

### `startCrayon(options)` from `orbit/crayon`

Brings out all of Crayon on the marked parts: the corner doodles and snail, bunting under `data-topbar`, a letter for each crayon colour in `data-wordmark`, the sun and moon in `data-theme-toggle`, and the paper plane. `createOrbit` runs it while the skin is `"crayon"`, so most apps never call it. If your app redraws those parts, it adds them again on the next frame. Options: `anchor` (where the plane takes off), `reducedMotion`, `doodles` and `plane` (set `false` to leave one out). Returns `{ fly, flights, stop }`; `stop()` takes every part away and gives the wordmark back its plain text.

### Sketchbook posters from `orbit/sketchbook`

Sketchbook needs three Google fonts and leaves body text in your own font, so paragraphs stay easy to read. Load them in your page (`SKETCHBOOK_FONTS` is the address) or with your framework's font loader; without them it falls back to system handwriting faces.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Caveat+Brush&family=Kalam:wght@400;700&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/deepujain/orbit/themes/sketchbook.css">
<section data-orbit="sketchbook">
  <figure class="sb-poster">
    <figcaption class="sb-words">
      <p class="sb-script"><span class="sb-swash">Bike Walk</span></p>
      <ul class="sb-lines"><li>Friends</li><li>Street style</li></ul>
    </figcaption>
    <div class="sb-stage">
      <span class="sb-letters" style="--sb-n:4" aria-hidden="true">WALK</span>
      <img class="sb-art" src="art/sketchbook/walk.webp" alt="Four friends walking together">
    </div>
  </figure>
</section>
```

| Piece | What it is |
| --- | --- |
| `sb-poster` | The poster; `data-side="left"` puts the drawing on the left and the words on the right. It stacks on phones and stays cream paper at night. |
| `sb-stage` | Holds the letters and the drawing; the letters size themselves to it |
| `sb-letters` | Huge yellow block letters behind the drawing, with a chalky edge; set `--sb-n` to the number of letters |
| `sb-art` | The drawing, standing in front of the letters; use art with a transparent ground. `--sb-art-height` caps its height (440px). |
| `sb-script`, `sb-marker`, `sb-hand` | Brush script, bold handwriting and plain handwriting (Kalam) |
| `sb-swash` | A mustard brush stroke under a word |
| `sb-lines` | Short handwritten captions, one per line |
| `sb-ticks` | Motion ticks for a corner |

`poster({ letters, art, alt, title, titleStyle, lines, side, ticks })` writes the same markup as a string. `SKETCHBOOK_ART` holds the URLs of the three drawings that ship in `art/sketchbook/` (`walk`, `ride` and `talk`), which bundlers also reach as `orbit/art/sketchbook/walk.webp`.

### Crayon's drawings from `orbit/crayon`

The same drawings, for an app that wants to place them itself. `crayon.css` styles them in light and dark.

| Export | What it is |
| --- | --- |
| `PLANE_SVG` | A folded paper plane facing right |
| `CRAYON_TOGGLE` | A light and dark button face: a smiling sun in light, a moon with stars in dark |
| `CRAYON_ICON` | A red crayon, for a style menu |
| `BUNTING` | A string of flags that hangs below a top bar |
| `LADYBUG_SVG` | A ladybug facing up |
| `SNAIL_SVG` | A snail; inside an element with the `cr-snail` class it crawls the width of the page and back |
| `planeFrames({ cx, cy }, width)` | Keyframes for one flight: a climb, a loop-the-loop and a glide off the right edge |
| `startCrayonPlane(options)` | Sends the plane off your brand every 14 to 26 seconds |

`startCrayonPlane` options: `anchor` (the element it takes off from, default `[data-brand]`), `active` (whether it may fly, default while the Crayon skin is on), `reducedMotion`, `every` and `first` (milliseconds between flights and before the first, as `[shortest, longest]`). It never flies under reduced motion or in a hidden tab, and returns `{ fly, flights, stop }`; `fly()` sends it now.

## Charts and motion

Dashboards built with orbit can build in the way modern dashboards do: cards rise, bars grow, lines draw, rings fill, dots pop and numbers count up as each block comes into view, and again when it comes back.

### Motion: `motion.css` and `startMotion(options)`

Mark a block with `data-motion` and each moving part inside it with `data-m`. Parts side by side start one after another. Mark a number with `data-count` and it counts up from zero.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/deepujain/orbit/themes/motion.css">
<section data-motion>
  <b data-count>1,204</b>
  <div class="bar" data-m="grow-y sheen" style="height:80%"></div>
</section>
```

| Effect | What it does |
| --- | --- |
| `rise`, `fade`, `blur` | Comes up into place, fades in, or comes into focus |
| `slide-left`, `slide-right` | Slides in from one side |
| `grow-x`, `grow-y` | Grows across from the left, or up from the bottom |
| `pop`, `zoom`, `flip` | Pops out from its centre, spins in, or flips down like a split-flap tile |
| `draw` | Draws an SVG line or ring; give it `pathLength="1"`, and `--m-fill` (0 to 1) to draw only part of it |
| `reveal` | Sweeps an area in from left to right |
| `drop` | Falls from `--m-x0`, `--m-y0` through `--m-x1`, `--m-y1` (offsets from where it rests) and settles with a small bounce |
| `sheen` | One light sweep across the part after it has grown |
| `pulse`, `float`, `shimmer` | Always on: a live dot, a gentle bob, a loading skeleton |

`--m-delay` waits before a part starts, `--m-step` sets the gap between neighbours (60ms), and `--m-cap` sets how many steps at most (12). Put `data-m-group` on a parent so that hovering one child sets the others back.

`createOrbit` runs `startMotion` for you; pass `motion: false` to leave blocks still. It holds each block at its first frame until enough of it is on screen (`threshold`, default 0.15) and plays it again whenever it comes back (`replay`, default true), and every block on screen plays again when a Record recording starts. Blocks your app redraws are found on the next frame. Under reduced motion everything shows complete and still. It returns `{ replay(block?), stop }`, and `skin.motion` is the one `createOrbit` started.

### Charts: `charts.css` and `orbit/charts`

Each builder takes plain data and returns the chart's markup as a string, plain SVG and HTML with no chart library. Every chart is a motion block and a `data-cat-chart`, and its colours follow the shadcn `--chart-1` to `--chart-5` variables, so each skin repaints it.

```js
import { columns, donut, compact } from "orbit/charts";
el.innerHTML = columns({ rows: [{ label: "Mon", value: 820 }, { label: "Tue", value: 940 }], format: (v) => `$${compact(v)}` });
```

| Kind | Builders |
| --- | --- |
| Numbers | `headline`, `statLine`, `kpi` |
| Columns and bars | `columns`, `stackedColumns`, `rankedBars`, `comboBarLine`, `highlightBars`, `targetBars`, `progressTargets`, `lollipops`, `podium`, `avatarColumns`, `dotMatrix`, `waterfall`, `bandColumns` |
| Lines and areas | `lineChart`, `areaChart`, `marginStrips`, `flowRibbon`, `stageArea` |
| Rings, pies and gauges | `donut`, `pie`, `hatchedDonut`, `radialRanks`, `splitGauge`, `blockGauge`, `gauge`, `radialSegments`, `coverageRings` |
| Shares | `treemap`, `breakdownStrip`, `tickBreakdown`, `hexShare`, `segmentedProgress`, `shareTable` |
| Grids, rows and flows | `heatGrid`, `calendarHeat`, `monthCalendar`, `butterfly`, `dotRows`, `funnel`, `stockBridge`, `shiftTimeline`, `rankTiles`, `dropColumns`, `flow` |

Charts drawn in SVG take `width` and `height` in drawing units; give a wide card a larger `width` so its text stays the same size. The example app shows each chart type once: the dashboard in `example/app.js`, the chart pages in `example/charts-page.js` and the Motion page in `example/motion-page.js`.

## Credits

The cat's meow is a public domain (CC0) recording from the "Micro Pack - Cat Meows" sound pack. Everything else is original work.

## Licence

[MIT](LICENSE)
