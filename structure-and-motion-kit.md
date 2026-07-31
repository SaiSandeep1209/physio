# Structure & Motion Kit

Page structure and transition effects extracted from `reviverehabphysiotherapy.com`
(WordPress + Elementor). Structure and motion only — no visual design, copy, or assets.

Everything lives in this one file. To use it, create three files from the code
blocks in sections 4–6 and keep them in the same folder.

| § | Contents |
|---|---|
| 1 | Page structure — the 15-section wireframe |
| 2 | Motion — what the source uses, and what I retuned |
| 3 | React version |
| 4 | `motion-kit.css` — full source |
| 5 | `motion-kit.js` — full source |
| 6 | `demo.html` — full source |
| 7 | Accessibility |

---

## 1 · Page structure

15 top-level sections. This is a conversion-oriented local-business layout: trust signals early, contact reachable from anywhere, services as a scannable grid.

```
┌──────────────────────────────────────────────┐
│  1  TOP BAR            3 col                 │  social icons only
├──────────────────────────────────────────────┤
│  2  HEADER   [sticky]  logo · nav · CTA      │  fadeIn on load
├──────────────────────────────────────────────┤
│  3  HERO               full-bleed slider     │  2 slides, cross-fade
│       H1                                     │
│       one-line subhead                       │
│       ★ social proof strip                   │  ← does real work
│       [ Primary CTA ]  [ Secondary CTA ]     │
├──────────────────────────────────────────────┤
│  4  WELCOME            single column         │  intro paragraph
├──────────────────────────────────────────────┤
│  5  COUNTERS           4 across              │  animate on view
│       10K · 20yrs · 100% · 10+               │
├──────────────────────────────────────────────┤
│  6  AUTHORITY          copy + portrait       │  named expert,
│       credentials + CTA                      │  prior institutions
├──────────────────────────────────────────────┤
│  7  SERVICES HEADING   centred               │
├──────────────────────────────────────────────┤
│  8  SERVICES GRID      10 cards              │  staggered fadeInUp
├──────────────────────────────────────────────┤
│  9  CTA BAND                                 │
├──────────────────────────────────────────────┤
│ 10  GALLERY            premises photos       │  proves the place exists
├──────────────────────────────────────────────┤
│ 11  WHY US             4 points              │
│ 12  TESTIMONIALS                             │
│ 13  MAP                                      │
├──────────────────────────────────────────────┤
│ 14  CONTACT            details │ form        │  2 locations, 4-field form
├──────────────────────────────────────────────┤
│ 15  FOOTER             brand · links · legal │
└──────────────────────────────────────────────┘
   FLOATING: call + WhatsApp, bottom-right, always visible
```

### Why this order works

Sections 3 → 5 → 6 are one continuous argument: *here's what we do* → *here's the volume we've done it at* → *here's the named person responsible*. For a local service business where the decision is trust-based, that sequence matters more than anything below the fold.

The floating call/WhatsApp pair is not decoration. For an Indian local-service site a large share of enquiries come by phone or WhatsApp, not by form. Keep it.

### What I'd change if you're reusing this

- **Sections 11–13 are three separate one-column bands with no headings.** That's three scroll-lengths for very little. Merge testimonials into the why-us band and put the map inside the contact section.
- **10 service cards is too many for one grid.** Show 6 and link the rest, or group them under two subheads.
- **The gallery does more work than you'd expect** — for a clinic, gym, café, or salon, photos of the actual premises reduce the "is this real" hesitation. Don't cut it.
- **The form has 4 fields** (Name, Phone, Subject, Message). Drop "Subject" — it's a field nobody wants to fill in. Replace with a category dropdown if you need routing.

---

## 2 · Motion

### What they actually use

| Effect | Their values | What I changed |
|---|---|---|
| `fadeInUp` | `translate3d(0,100%,0)`, 1.25s, default ease | 24px travel, 0.7s, decelerating ease |
| `fadeIn` | `translateY(-10px)`, opacity | kept |
| Card hover | `background .3s, border .3s, border-radius .3s, box-shadow .3s, transform .4s` | kept — the explicit property list is correct |
| Counters | 2000ms linear | 1600ms ease-out cubic |
| Hero | `e--animation-fade` cross-fade | kept, added pause-on-hover and tab-hidden |
| `transition: all` | on 160 elements | removed |

**The two fixes that matter most:**

**Travel distance.** `translate3d(0, 100%, 0)` moves an element up by its own full height. On a 320px service card that's 320px of travel in 1.25s — the card is visibly still arriving after you've started reading it. 24px is enough for the eye to register motion as motion.

**Easing.** They left it on the browser default (`ease`), which is symmetrical and reads as mechanical. `cubic-bezier(.22, 1, .36, 1)` decelerates hard at the end, so things settle rather than stop.

### Usage

```html
<link rel="stylesheet" href="motion-kit.css">
<script src="motion-kit.js" defer></script>
```

```html
<!-- reveal on scroll -->
<div class="mk-rise">…</div>
<div class="mk-rise mk-rise--left">…</div>
<img class="mk-fade" src="…" alt="…">

<!-- staggered grid -->
<div class="services" data-mk-stagger="70">
  <article class="mk-rise mk-card mk-card--sweep">…</article>
  <article class="mk-rise mk-card mk-card--sweep">…</article>
</div>

<!-- counter -->
<span data-mk-count="10" data-mk-suffix="K">0</span>

<!-- sticky header -->
<header class="mk-hdr">…</header>
<header class="mk-hdr mk-hdr--auto">…</header>   <!-- hides on scroll down -->

<!-- hero slider -->
<div class="mk-slider" data-mk-interval="5500">
  <div class="mk-slide is-active mk-slide--drift">…</div>
  <div class="mk-slide mk-slide--drift">…</div>
</div>

<!-- floating buttons -->
<div class="mk-floats">
  <a class="mk-float" href="https://wa.me/…">…</a>
  <a class="mk-float" href="tel:…">…</a>
</div>
```

Full class list: `mk-rise` (+ `--down --left --right --scale`), `mk-fade`, `mk-card` (+ `--sweep`), `mk-zoom`, `mk-desat`, `mk-link`, `mk-btn`, `mk-hdr` (+ `--auto`), `mk-slider` / `mk-slide` (+ `--drift`), `mk-draw`, `mk-floats` / `mk-float`, `mk-d1`–`mk-d6`.

After injecting content dynamically, call `window.MotionKit.refresh()`.

---

## 3 · React version

The CSS drops in unchanged. Replace `motion-kit.js` with a hook:

```jsx
import { useEffect, useRef } from "react";

export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px", ...options }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
```

```jsx
function ServiceCard({ title, body, delay = 0 }) {
  const ref = useReveal();
  return (
    <article
      ref={ref}
      className="mk-rise mk-card mk-card--sweep"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}
```

If the project already has Framer Motion, skip the hook entirely and use `whileInView` with a shared variant — but don't add Framer Motion just for this. The hook is 20 lines and no bundle cost.

---

## 4 · `motion-kit.css`

Save as `motion-kit.css`.

```css
/* ==========================================================================
   MOTION KIT
   Transition effects extracted from reviverehabphysiotherapy.com
   Retuned for feel and performance. Framework-agnostic.

   Usage:  <link rel="stylesheet" href="motion-kit.css">
           <script src="motion-kit.js" defer></script>
   ========================================================================== */

:root{
  /* One easing for everything. Their site used the browser default (ease),
     which is why the fades feel mushy. This one decelerates hard. */
  --mk-ease: cubic-bezier(.22, 1, .36, 1);

  --mk-fast: .3s;
  --mk-base: .45s;
  --mk-slow: .7s;

  /* Travel distance for reveals. Theirs was translate3d(0,100%,0) — the
     element's own full height. On a tall card that's 300px+ of travel and
     it reads as sluggish. 24px is enough to register as motion. */
  --mk-rise: 24px;
}

/* ==========================================================================
   1 · SCROLL REVEAL  —  their fadeInUp, retuned
   Add class="mk-rise" to any element. JS adds .is-in when it enters view.
   ========================================================================== */
.mk-rise{
  opacity:0;
  transform:translateY(var(--mk-rise));
  transition:opacity var(--mk-slow) var(--mk-ease),
             transform var(--mk-slow) var(--mk-ease);
  will-change:opacity, transform;
}
.mk-rise.is-in{opacity:1;transform:none;will-change:auto}

/* Directional variants */
.mk-rise--down{transform:translateY(calc(var(--mk-rise) * -1))}
.mk-rise--left{transform:translateX(var(--mk-rise))}
.mk-rise--right{transform:translateX(calc(var(--mk-rise) * -1))}
.mk-rise--scale{transform:translateY(var(--mk-rise)) scale(.97)}
.mk-rise--down.is-in,
.mk-rise--left.is-in,
.mk-rise--right.is-in,
.mk-rise--scale.is-in{transform:none}

/* Fade only, no travel — for large images and hero copy */
.mk-fade{opacity:0;transition:opacity var(--mk-slow) var(--mk-ease)}
.mk-fade.is-in{opacity:1}

/* ==========================================================================
   2 · STAGGER
   Put data-mk-stagger on a container; JS assigns incremental delays to its
   .mk-rise children. Or hardcode with these classes.
   ========================================================================== */
.mk-d1{transition-delay:60ms}
.mk-d2{transition-delay:120ms}
.mk-d3{transition-delay:180ms}
.mk-d4{transition-delay:240ms}
.mk-d5{transition-delay:300ms}
.mk-d6{transition-delay:360ms}

/* ==========================================================================
   3 · CARD HOVER  —  their property list, kept
   They explicitly listed properties instead of using `all`. That part was
   right. Reuse it. 160 elements on their site still used `all` though,
   which forces the browser to watch every animatable property.
   ========================================================================== */
.mk-card{
  transition:background var(--mk-fast) var(--mk-ease),
             border-color var(--mk-fast) var(--mk-ease),
             box-shadow var(--mk-base) var(--mk-ease),
             transform var(--mk-base) var(--mk-ease);
}
.mk-card:hover,
.mk-card:focus-within{
  transform:translateY(-5px);
  box-shadow:0 18px 44px rgba(0,0,0,.10);
}

/* Accent line that sweeps under a card on hover */
.mk-card--sweep{position:relative;overflow:hidden}
.mk-card--sweep::after{
  content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;
  background:currentColor;
  transform:scaleX(0);transform-origin:left;
  transition:transform var(--mk-base) var(--mk-ease);
}
.mk-card--sweep:hover::after,
.mk-card--sweep:focus-within::after{transform:scaleX(1)}

/* Icon nudge inside a hovered card */
.mk-card .mk-ico{transition:transform var(--mk-base) var(--mk-ease)}
.mk-card:hover .mk-ico{transform:rotate(-7deg) scale(1.06)}

/* Image zoom inside a fixed frame */
.mk-zoom{overflow:hidden}
.mk-zoom img{transition:transform .8s var(--mk-ease);display:block;width:100%}
.mk-zoom:hover img{transform:scale(1.07)}

/* Grayscale → colour, for team photos */
.mk-desat{filter:grayscale(1);transition:filter .6s var(--mk-ease)}
.mk-desat:hover{filter:grayscale(0)}

/* ==========================================================================
   4 · LINK UNDERLINE
   ========================================================================== */
.mk-link{position:relative;display:inline-block}
.mk-link::after{
  content:"";position:absolute;left:0;bottom:-2px;height:1.5px;width:100%;
  background:currentColor;transform:scaleX(0);transform-origin:left;
  transition:transform var(--mk-base) var(--mk-ease);
}
.mk-link:hover::after,
.mk-link:focus-visible::after{transform:scaleX(1)}

/* ==========================================================================
   5 · BUTTON
   ========================================================================== */
.mk-btn{
  transition:background var(--mk-fast) var(--mk-ease),
             color var(--mk-fast) var(--mk-ease),
             transform var(--mk-base) var(--mk-ease),
             box-shadow var(--mk-base) var(--mk-ease);
}
.mk-btn:hover{transform:translateY(-2px)}
.mk-btn:active{transform:translateY(0);transition-duration:.08s}

/* ==========================================================================
   6 · STICKY HEADER
   JS toggles .is-stuck past 12px of scroll.
   ========================================================================== */
.mk-hdr{
  position:sticky;top:0;z-index:60;
  transition:box-shadow var(--mk-fast) var(--mk-ease),
             background var(--mk-fast) var(--mk-ease);
}
.mk-hdr.is-stuck{box-shadow:0 6px 26px rgba(0,0,0,.07)}

/* Header that hides on scroll down, returns on scroll up */
.mk-hdr--auto{transition:transform var(--mk-base) var(--mk-ease), box-shadow var(--mk-fast) var(--mk-ease)}
.mk-hdr--auto.is-hidden{transform:translateY(-100%)}

/* ==========================================================================
   7 · HERO CROSS-FADE SLIDER  —  their e--animation-fade
   Slides stack; JS toggles .is-active.
   ========================================================================== */
.mk-slider{position:relative;isolation:isolate}
.mk-slide{
  position:absolute;inset:0;opacity:0;
  transition:opacity 1s var(--mk-ease);
  pointer-events:none;
}
.mk-slide.is-active{opacity:1;pointer-events:auto}
.mk-slide:first-child{position:relative} /* first slide sets the height */

/* Slow drift on the background image. Remove if it feels like too much. */
.mk-slide--drift.is-active{animation:mk-drift 14s ease-out forwards}
@keyframes mk-drift{from{transform:scale(1)}to{transform:scale(1.07)}}

/* ==========================================================================
   8 · SVG DRAW-IN
   Set --mk-len to roughly the path length.
   ========================================================================== */
.mk-draw{
  stroke-dasharray:var(--mk-len,300);
  stroke-dashoffset:var(--mk-len,300);
}
.mk-draw.is-in{
  animation:mk-draw 1.3s var(--mk-ease) forwards;
}
@keyframes mk-draw{to{stroke-dashoffset:0}}

/* ==========================================================================
   9 · FLOATING ACTION BUTTONS  (call / WhatsApp)
   ========================================================================== */
.mk-floats{position:fixed;right:18px;bottom:18px;z-index:70;display:grid;gap:11px}
.mk-float{
  width:52px;height:52px;border-radius:50%;
  display:grid;place-items:center;color:#fff;
  box-shadow:0 8px 22px rgba(0,0,0,.24);
  transition:transform var(--mk-base) var(--mk-ease), box-shadow var(--mk-base) var(--mk-ease);
}
.mk-float:hover{transform:scale(1.09);box-shadow:0 12px 30px rgba(0,0,0,.3)}

/* Entrance after a delay, so they don't compete with the hero */
.mk-float{opacity:0;transform:scale(.6)}
.mk-floats.is-in .mk-float{opacity:1;transform:scale(1)}
.mk-floats.is-in .mk-float:nth-child(2){transition-delay:80ms}

/* ==========================================================================
   10 · ACCESSIBILITY  —  non-negotiable
   ========================================================================== */
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration:.001ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.001ms !important;
    scroll-behavior:auto !important;
  }
  .mk-rise,.mk-fade{opacity:1 !important;transform:none !important}
  .mk-draw{stroke-dashoffset:0 !important}
  .mk-float{opacity:1 !important;transform:none !important}
  .mk-slide--drift.is-active{animation:none}
}

/* Never ship this. Listed so you can grep for it.
   .something { transition: all .3s; }
   It was on 160 elements of the reference site. */
```

---

## 5 · `motion-kit.js`

Save as `motion-kit.js`.

```javascript
/* ==========================================================================
   MOTION KIT — JS
   Pairs with motion-kit.css. No dependencies. ~3KB.

   <script src="motion-kit.js" defer></script>

   Everything is opt-in via class or data attribute, and everything
   short-circuits under prefers-reduced-motion.
   ========================================================================== */

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     1 · SCROLL REVEAL
     <div class="mk-rise">…</div>
     <div class="mk-rise mk-rise--left">…</div>

     Reveals once and unobserves. Their site re-ran the animation on every
     re-entry, which is distracting on a long page.
     ------------------------------------------------------------------ */
  function initReveal() {
    var targets = document.querySelectorAll(".mk-rise, .mk-fade, .mk-draw");
    if (!targets.length) return;

    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -8% 0px"  // fire slightly before full entry
    });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     2 · STAGGER
     <div data-mk-stagger>            → 70ms steps
     <div data-mk-stagger="110">      → 110ms steps

     Delay resets per row on a wrapping grid, so a 4-up grid doesn't have
     its last card waiting 700ms.
     ------------------------------------------------------------------ */
  function initStagger() {
    document.querySelectorAll("[data-mk-stagger]").forEach(function (box) {
      var step = parseInt(box.dataset.mkStagger, 10) || 70;
      var kids = box.querySelectorAll(":scope > .mk-rise, :scope > .mk-fade");
      var perRow = 4;
      kids.forEach(function (el, i) {
        el.style.transitionDelay = (i % perRow) * step + "ms";
      });
    });
  }

  /* ------------------------------------------------------------------
     3 · COUNTERS
     <span data-mk-count="10" data-mk-suffix="K" data-mk-duration="1600">0</span>

     Their Elementor counters ran 2000ms linear. 1600ms with an ease-out
     cubic lands better — the number settles instead of stopping dead.
     ------------------------------------------------------------------ */
  function initCounters() {
    var els = document.querySelectorAll("[data-mk-count]");
    if (!els.length) return;

    function run(el) {
      var target = parseFloat(el.dataset.mkCount) || 0;
      var prefix = el.dataset.mkPrefix || "";
      var suffix = el.dataset.mkSuffix || "";
      var dur = parseInt(el.dataset.mkDuration, 10) || 1600;
      var decimals = (String(target).split(".")[1] || "").length;

      if (reduce) {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
        return;
      }

      var t0 = performance.now();
      (function tick(now) {
        var p = Math.min((now - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }

    if (!("IntersectionObserver" in window)) {
      els.forEach(run);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
      });
    }, { threshold: 0.5 });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     4 · STICKY HEADER
     <header class="mk-hdr">              → shadow on scroll
     <header class="mk-hdr mk-hdr--auto"> → also hides on scroll down
     ------------------------------------------------------------------ */
  function initHeader() {
    var hdr = document.querySelector(".mk-hdr");
    if (!hdr) return;

    var auto = hdr.classList.contains("mk-hdr--auto");
    var last = window.scrollY;
    var ticking = false;

    function update() {
      var y = window.scrollY;
      hdr.classList.toggle("is-stuck", y > 12);

      if (auto) {
        var down = y > last && y > 200;
        hdr.classList.toggle("is-hidden", down);
      }
      last = y;
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    update();
  }

  /* ------------------------------------------------------------------
     5 · HERO CROSS-FADE SLIDER
     <div class="mk-slider" data-mk-interval="5500">
       <div class="mk-slide is-active">…</div>
       <div class="mk-slide">…</div>
     </div>

     Pauses on hover and when the tab is backgrounded.
     ------------------------------------------------------------------ */
  function initSliders() {
    document.querySelectorAll(".mk-slider").forEach(function (slider) {
      var slides = slider.querySelectorAll(".mk-slide");
      if (slides.length < 2) return;

      var i = 0;
      var interval = parseInt(slider.dataset.mkInterval, 10) || 5500;
      var timer = null;
      var paused = false;

      slides[0].classList.add("is-active");
      if (reduce) return;  // static first slide

      function next() {
        if (paused || document.hidden) return;
        slides[i].classList.remove("is-active");
        i = (i + 1) % slides.length;
        slides[i].classList.add("is-active");
      }

      timer = setInterval(next, interval);
      slider.addEventListener("mouseenter", function () { paused = true; });
      slider.addEventListener("mouseleave", function () { paused = false; });
      slider.addEventListener("focusin", function () { paused = true; });
    });
  }

  /* ------------------------------------------------------------------
     6 · FLOATING BUTTONS — delayed entrance
     ------------------------------------------------------------------ */
  function initFloats() {
    var floats = document.querySelector(".mk-floats");
    if (!floats) return;
    if (reduce) { floats.classList.add("is-in"); return; }
    setTimeout(function () { floats.classList.add("is-in"); }, 900);
  }

  /* ------------------------------------------------------------------
     7 · SMOOTH ANCHOR SCROLL WITH HEADER OFFSET
     Stops a sticky header from covering the section you jumped to.
     ------------------------------------------------------------------ */
  function initAnchors() {
    var hdr = document.querySelector(".mk-hdr");
    var offset = hdr ? hdr.offsetHeight + 12 : 0;

    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var t = document.querySelector(a.getAttribute("href"));
        if (!t) return;
        ev.preventDefault();
        window.scrollTo({
          top: t.getBoundingClientRect().top + window.scrollY - offset,
          behavior: reduce ? "auto" : "smooth"
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  function boot() {
    initStagger();   // must run before initReveal so delays are set
    initReveal();
    initCounters();
    initHeader();
    initSliders();
    initFloats();
    initAnchors();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  // Re-scan after adding content dynamically:  window.MotionKit.refresh()
  window.MotionKit = { refresh: boot };
})();
```

---

## 6 · `demo.html`

Save as `demo.html` alongside the two files above, then open it in a browser.
Every effect runs on deliberately unstyled boxes so you can judge the motion
without a design in the way.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Motion Kit — demo</title>
<link rel="stylesheet" href="motion-kit.css">
<style>
  /* Deliberately plain. This is a motion demo, not a design.
     Swap in your own styles; the mk-* classes carry the behaviour. */
  *{box-sizing:border-box}
  body{margin:0;font:16px/1.6 system-ui,sans-serif;color:#1a1a1a;background:#fafafa}
  .wrap{max-width:1000px;margin:0 auto;padding:0 24px}
  section{padding:88px 0;border-bottom:1px solid #e5e5e5}
  h2{font-size:1.5rem;margin:0 0 6px}
  .note{color:#777;font-size:.9rem;margin:0 0 32px}
  code{background:#eee;padding:2px 6px;border-radius:4px;font-size:.85em}

  .box{background:#fff;border:1px solid #ddd;border-radius:10px;padding:24px;color:#1a44a0}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
  .row{display:flex;gap:14px;flex-wrap:wrap}
  .row .box{flex:1;min-width:170px}

  header.mk-hdr{background:rgba(250,250,250,.9);backdrop-filter:blur(12px);border-bottom:1px solid #e5e5e5}
  .hdr-in{display:flex;align-items:center;gap:20px;height:64px;max-width:1000px;margin:0 auto;padding:0 24px}
  .hdr-in strong{margin-right:auto}

  .mk-slider{height:300px;border-radius:12px;overflow:hidden;color:#fff}
  .mk-slide{display:grid;place-items:center;font-size:1.4rem;height:300px}
  .s1{background:linear-gradient(135deg,#12376F,#1D448E)}
  .s2{background:linear-gradient(135deg,#8A2020,#C92A2A)}
  .s3{background:linear-gradient(135deg,#14532d,#166534)}

  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;text-align:center}
  .stats .n{font-size:2.4rem;font-weight:600;color:#1D448E;font-variant-numeric:tabular-nums}
  .stats .l{font-size:.78rem;text-transform:uppercase;letter-spacing:.12em;color:#777}
  @media(max-width:640px){.stats{grid-template-columns:repeat(2,1fr)}}

  .mk-float{background:#1D448E;font-size:1.1rem;text-decoration:none}
  .mk-float:last-child{background:#25D366}
  .mk-btn{background:#C92A2A;color:#fff;border:0;padding:13px 26px;border-radius:999px;font:inherit;font-size:.95rem;cursor:pointer}
  .mk-link{color:#1D448E;text-decoration:none;font-weight:500}
  .frame{height:170px;border-radius:10px}
  .frame img{height:170px;object-fit:cover}
</style>
</head>
<body>

<header class="mk-hdr">
  <div class="hdr-in">
    <strong>Motion Kit</strong>
    <a class="mk-link" href="#reveal">Reveal</a>
    <a class="mk-link" href="#stagger">Stagger</a>
    <a class="mk-link" href="#counters">Counters</a>
    <button class="mk-btn">Book now</button>
  </div>
</header>

<div class="wrap">

  <section>
    <h2>7 · Hero cross-fade slider</h2>
    <p class="note"><code>.mk-slider</code> with <code>.mk-slide</code> children. Pauses on hover and when the tab is hidden.</p>
    <div class="mk-slider" data-mk-interval="4000">
      <div class="mk-slide s1 mk-slide--drift is-active">Slide one</div>
      <div class="mk-slide s2 mk-slide--drift">Slide two</div>
      <div class="mk-slide s3 mk-slide--drift">Slide three</div>
    </div>
  </section>

  <section id="reveal">
    <h2>1 · Scroll reveal, four directions</h2>
    <p class="note"><code>.mk-rise</code> plus an optional <code>--down --left --right --scale</code>.</p>
    <div class="row">
      <div class="box mk-rise">up (default)</div>
      <div class="box mk-rise mk-rise--down">down</div>
      <div class="box mk-rise mk-rise--left">left</div>
      <div class="box mk-rise mk-rise--right">right</div>
      <div class="box mk-rise mk-rise--scale">scale</div>
    </div>
  </section>

  <section id="stagger">
    <h2>2 + 3 · Staggered grid with card hover</h2>
    <p class="note"><code>data-mk-stagger="70"</code> on the grid, <code>.mk-card .mk-card--sweep</code> on each card. Hover one.</p>
    <div class="grid" data-mk-stagger="70">
      <article class="box mk-rise mk-card mk-card--sweep"><strong>Service one</strong><br><span style="color:#666;font-size:.9rem">Hover for lift and sweep.</span></article>
      <article class="box mk-rise mk-card mk-card--sweep"><strong>Service two</strong><br><span style="color:#666;font-size:.9rem">Hover for lift and sweep.</span></article>
      <article class="box mk-rise mk-card mk-card--sweep"><strong>Service three</strong><br><span style="color:#666;font-size:.9rem">Hover for lift and sweep.</span></article>
      <article class="box mk-rise mk-card mk-card--sweep"><strong>Service four</strong><br><span style="color:#666;font-size:.9rem">Hover for lift and sweep.</span></article>
      <article class="box mk-rise mk-card mk-card--sweep"><strong>Service five</strong><br><span style="color:#666;font-size:.9rem">Delay resets per row.</span></article>
      <article class="box mk-rise mk-card mk-card--sweep"><strong>Service six</strong><br><span style="color:#666;font-size:.9rem">Delay resets per row.</span></article>
    </div>
  </section>

  <section id="counters">
    <h2>3 · Counters</h2>
    <p class="note"><code>data-mk-count</code> with optional <code>data-mk-prefix</code>, <code>data-mk-suffix</code>, <code>data-mk-duration</code>.</p>
    <div class="stats">
      <div><div class="n" data-mk-count="10" data-mk-suffix="K">0</div><div class="l">Clients</div></div>
      <div><div class="n" data-mk-count="20" data-mk-suffix="+">0</div><div class="l">Years</div></div>
      <div><div class="n" data-mk-count="100" data-mk-suffix="%">0</div><div class="l">Satisfaction</div></div>
      <div><div class="n" data-mk-count="4.9">0</div><div class="l">Rating</div></div>
    </div>
  </section>

  <section>
    <h2>3 · Image zoom and desaturate</h2>
    <p class="note"><code>.mk-zoom</code> for a frame-contained zoom, <code>.mk-desat</code> for grayscale-to-colour on team photos.</p>
    <div class="row">
      <div class="mk-zoom frame mk-rise" style="flex:1">
        <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%231D448E'/><text x='300' y='210' font-size='30' fill='white' text-anchor='middle' font-family='sans-serif'>zoom on hover</text></svg>" alt="">
      </div>
      <div class="mk-desat frame mk-rise" style="flex:1">
        <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%23C92A2A'/><text x='300' y='210' font-size='26' fill='white' text-anchor='middle' font-family='sans-serif'>colour on hover</text></svg>" alt="">
      </div>
    </div>
  </section>

  <section>
    <h2>8 · SVG draw-in</h2>
    <p class="note"><code>.mk-draw</code> with <code>--mk-len</code> set to roughly the path length.</p>
    <svg viewBox="0 0 400 120" style="max-width:400px" class="mk-rise">
      <path class="mk-draw" style="--mk-len:520" d="M10 90 C 90 90, 110 20, 190 60 S 310 100, 390 25"
            fill="none" stroke="#1D448E" stroke-width="4" stroke-linecap="round"/>
    </svg>
  </section>

  <section>
    <h2>4 + 5 · Link underline and button</h2>
    <p class="note">Hover the link. Press and hold the button.</p>
    <p><a class="mk-link" href="#">Underline sweeps from the left</a></p>
    <button class="mk-btn">Book an appointment</button>
  </section>

  <section style="border:0">
    <h2>10 · Reduced motion</h2>
    <p class="note">Turn on "reduce motion" in your OS settings and reload. Everything above appears instantly, the slider stops on slide one, and counters jump to their final value. No content is hidden.</p>
  </section>

</div>

<div class="mk-floats">
  <a class="mk-float" href="#" aria-label="WhatsApp">W</a>
  <a class="mk-float" href="#" aria-label="Call">C</a>
</div>

<script src="motion-kit.js" defer></script>
</body>
</html>
```

---

## 7 · Accessibility

`motion-kit.css` includes a `prefers-reduced-motion` block that neutralises everything, and `motion-kit.js` checks the same query before running counters, the slider, and smooth scroll. Both are already wired up — don't strip them.

Two things the kit can't do for you:

- Give the slider **pause controls** if you raise the interval above ~6s, or set only one slide. Auto-advancing carousels are a known accessibility problem.
- Keep **visible focus rings**. The hover states here all have `:focus-within` or `:focus-visible` equivalents, but your own styles need to not remove the outline.
